/* Знариум — приложение для учебного курса 6 класса. */
(function () {
  "use strict";
  const DATA = window.ZNARIUM_GRADE6;
  const BOOK_MAP = window.ZNARIUM_BOOK_CURRICULUM || {books:[]};
  if (!DATA || !Array.isArray(DATA.subjects)) {
    document.getElementById("app").innerHTML = '<div class="empty-state"><h3>Не удалось загрузить каталог 6 класса</h3><p>Проверьте, что grade6-data.js подключён перед app.js.</p></div>';
    return;
  }
  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem("znarium_progress") || "{}");
      let completed = Array.isArray(raw.completed) ? raw.completed : [];
      const courseVersion = "spotlight6-modules-10-v1";
      const savedCourseVersion = localStorage.getItem("znarium_english_course_version");
      if(savedCourseVersion!==courseVersion){
        completed=completed.filter(function(key){return !String(key).startsWith("english:");});
        localStorage.setItem("znarium_english_course_version",courseVersion);
      }
      return {
        completedTopics: completed.length,
        testsPassed: Number(raw.testsPassed) || 0,
        minutes: Number(raw.minutes) || 0,
        completed: completed,
        history: Array.isArray(raw.history) ? raw.history : []
      };
    } catch (e) {
      return {completedTopics:0,testsPassed:0,minutes:0,completed:[],history:[]};
    }
  }
  const state = {
    page:"home",
    grade:6,
    subjectId:null,
    unitIndex:0,
    topicIndex:0,
    lessonTab:"theory",
    quiz:null,
    answers:{},
    selectedTheoryArticle:null,
    selectedBooks:(function(){try{return JSON.parse(localStorage.getItem("znarium_selected_books")||"{}");}catch(e){return {};}})(),
    progress:loadProgress()
  };
  const root = document.getElementById("app");
  const breadcrumb = document.getElementById("breadcrumb");
  const search = document.getElementById("globalSearch");
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const THEORY_READ_STORAGE_KEY = "znarium_theory_read_v1";
  let theoryReadState = loadTheoryReadState();
  let theoryReadingSession = null;

  function loadTheoryReadState() {
    try {
      const value=JSON.parse(localStorage.getItem(THEORY_READ_STORAGE_KEY)||"{}");
      return value && typeof value==="object" && !Array.isArray(value) ? value : {};
    } catch(e) { return {}; }
  }
  function theoryReadTopicKey(subjectId,unitIndex,topicIndex) {
    return String(subjectId)+"::"+String(unitIndex)+"::"+String(topicIndex);
  }
  function theoryReadArticleId(article) {
    return String(article && (article.id||article.title) || "unknown-article");
  }
  function getStoredTheoryArticle(subjectId,unitIndex,topicIndex,article) {
    const topic=theoryReadState[theoryReadTopicKey(subjectId,unitIndex,topicIndex)]||{};
    return topic[theoryReadArticleId(article)]||null;
  }
  function getTheoryArticleProgress(subjectId,unitIndex,topicIndex,article) {
    const saved=getStoredTheoryArticle(subjectId,unitIndex,topicIndex,article);
    if(saved===true || typeof saved==="string")return 1;
    if(saved && typeof saved==="object")return Math.max(0,Math.min(1,Number(saved.progress)||0));
    return 0;
  }
  function isTheoryArticleRead(subjectId,unitIndex,topicIndex,article) {
    return getTheoryArticleProgress(subjectId,unitIndex,topicIndex,article)>=0.999;
  }
  function theoryArticlesReadCount(articles,subjectId,unitIndex,topicIndex) {
    return (articles||[]).reduce(function(total,article){
      return total+getTheoryArticleProgress(subjectId,unitIndex,topicIndex,article);
    },0);
  }
  function countTheoryWords(value) {
    return (String(value||"").match(/[A-Za-zА-Яа-яЁё0-9]+(?:[-’'][A-Za-zА-Яа-яЁё0-9]+)*/g)||[]).length;
  }
  function collectTheoryText(value,result) {
    if(value==null)return;
    if(typeof value==="string" || typeof value==="number") {
      result.push(String(value));
      return;
    }
    if(Array.isArray(value)) {
      value.forEach(function(item){collectTheoryText(item,result);});
      return;
    }
    if(typeof value==="object") {
      Object.keys(value).forEach(function(key){
        if(key!=="id" && key!=="kind" && key!=="diagram")collectTheoryText(value[key],result);
      });
    }
  }
  function getTheoryArticleWordCount(article) {
    const chunks=[];
    collectTheoryText(article,chunks);
    return Math.max(1,countTheoryWords(chunks.join(" ")));
  }
  function getTheoryTopicReadProgress(articles,subjectId,unitIndex,topicIndex) {
    const list=articles||[];
    let completed=0,total=0;
    list.forEach(function(article){
      const weight=getTheoryArticleWordCount(article);
      total+=weight;
      completed+=weight*getTheoryArticleProgress(subjectId,unitIndex,topicIndex,article);
    });
    return total?Math.max(0,Math.min(1,completed/total)):0;
  }
  function updateTheoryProgressIndicator() {
    const indicator=root.querySelector("[data-theory-progress]");
    if(!indicator)return;
    const subject=currentSubject();
    const topic=currentTopic();
    if(!subject||!topic)return;
    const articles=getTheoryArticles(subject,state.unitIndex,state.topicIndex,topic);
    const progress=getTheoryTopicReadProgress(articles,subject.id,state.unitIndex,state.topicIndex);
    const complete=progress>=0.999;
    indicator.style.setProperty("--theory-progress",String(Math.round(progress*10000)/100)+"%");
    indicator.classList.toggle("is-complete",complete);
    indicator.textContent=complete?"✓":"";
    indicator.setAttribute("aria-label",complete?"Теория прочитана полностью":"Прочитано "+Math.round(progress*100)+"% теории");
    indicator.setAttribute("aria-valuenow",String(Math.round(progress*100)));
  }
  function hashTheoryPart(value) {
    const text=String(value||"").replace(/\s+/g," ").trim().slice(0,120);
    let hash=2166136261;
    for(let i=0;i<text.length;i++) {
      hash^=text.charCodeAt(i);
      hash=Math.imul(hash,16777619);
    }
    return (hash>>>0).toString(36);
  }
  function saveTheoryArticleProgress(session) {
    const previous=getStoredTheoryArticle(session.subjectId,session.unitIndex,session.topicIndex,session.article);
    if(previous===true || typeof previous==="string") {
      session.progress=1;
      return;
    }
    const parts={};
    let completed=0,total=0;
    session.parts.forEach(function(part){
      const progress=Math.max(0,Math.min(1,part.seconds/part.requiredSeconds));
      parts[part.id]={seconds:Math.round(part.seconds*10)/10,progress:Math.round(progress*10000)/10000};
      completed+=part.words*progress;
      total+=part.words;
    });
    const measured=total?completed/total:0;
    const previousProgress=previous && typeof previous==="object"?Number(previous.progress)||0:0;
    session.progress=Math.max(previousProgress,Math.min(1,measured));
    const key=session.topicKey;
    if(!theoryReadState[key])theoryReadState[key]={};
    theoryReadState[key][session.articleId]={
      version:2,
      progress:Math.round(session.progress*10000)/10000,
      parts:parts,
      updatedAt:new Date().toISOString()
    };
    try { localStorage.setItem(THEORY_READ_STORAGE_KEY,JSON.stringify(theoryReadState)); } catch(e) {}
    updateTheoryProgressIndicator();
  }
  function stopTheoryReading() {
    if(!theoryReadingSession)return;
    const session=theoryReadingSession;
    saveTheoryArticleProgress(session);
    clearInterval(session.timer);
    window.removeEventListener("scroll",session.onActivity);
    window.removeEventListener("wheel",session.onActivity);
    window.removeEventListener("touchstart",session.onActivity);
    root.removeEventListener("pointermove",session.onActivity);
    root.removeEventListener("pointerdown",session.onActivity);
    document.removeEventListener("keydown",session.onActivity);
    document.removeEventListener("visibilitychange",session.onVisibility);
    theoryReadingSession=null;
  }
  function configureTheoryAutoRead() {
    const isArticleView=state.page==="lesson" && state.lessonTab!=="practice" && Boolean(state.selectedTheoryArticle);
    if(!isArticleView) { stopTheoryReading(); return; }
    const subject=currentSubject();
    const body=root.querySelector("[data-theory-reading-body]");
    if(!subject||!body) { stopTheoryReading(); return; }
    const articleKey=String(state.selectedTheoryArticle);
    const topicKey=theoryReadTopicKey(subject.id,state.unitIndex,state.topicIndex);
    const sessionKey=topicKey+"::"+articleKey;
    if(theoryReadingSession && theoryReadingSession.key===sessionKey && theoryReadingSession.body===body)return;
    stopTheoryReading();
    const articles=getTheoryArticles(subject,state.unitIndex,state.topicIndex,currentTopic());
    const article=articles.find(function(item){return String(item.id)===articleKey;});
    if(!article)return;
    const saved=getStoredTheoryArticle(subject.id,state.unitIndex,state.topicIndex,article);
    if(saved===true || typeof saved==="string" || (saved && Number(saved.progress)>=0.999))return;
    const savedParts=saved && saved.parts && typeof saved.parts==="object"?saved.parts:{};
    let elements=Array.prototype.slice.call(body.querySelectorAll("p, li, .theory-comparison td, .theory-comparison th"));
    elements=elements.filter(function(element){
      return countTheoryWords(element.innerText||element.textContent||"")>=2;
    });
    if(!elements.length)elements=[body];
    const parts=elements.map(function(element,index){
      const text=element.innerText||element.textContent||"";
      const words=Math.max(1,countTheoryWords(text));
      const id=String(index)+":"+hashTheoryPart(text);
      const old=savedParts[id]||{};
      return {
        id:id,element:element,words:words,
        requiredSeconds:Math.max(2,Math.min(120,Math.ceil(words/3.2))),
        seconds:Math.max(0,Math.min(Number(old.seconds)||0,Math.max(2,Math.min(120,Math.ceil(words/3.2)))))
      };
    });
    const session={
      key:sessionKey,topicKey:topicKey,articleId:theoryReadArticleId(article),
      subjectId:subject.id,unitIndex:state.unitIndex,topicIndex:state.topicIndex,
      article:article,body:body,parts:parts,progress:getTheoryArticleProgress(subject.id,state.unitIndex,state.topicIndex,article),
      lastActivity:Date.now(),timer:null,persistTicks:0,onActivity:null,onVisibility:null
    };
    session.onActivity=function(){session.lastActivity=Date.now();};
    session.onVisibility=function(){
      if(document.visibilityState==="visible")session.lastActivity=Date.now();
      saveTheoryArticleProgress(session);
    };
    theoryReadingSession=session;
    window.addEventListener("scroll",session.onActivity,{passive:true});
    window.addEventListener("wheel",session.onActivity,{passive:true});
    window.addEventListener("touchstart",session.onActivity,{passive:true});
    root.addEventListener("pointermove",session.onActivity,{passive:true});
    root.addEventListener("pointerdown",session.onActivity,{passive:true});
    document.addEventListener("keydown",session.onActivity);
    document.addEventListener("visibilitychange",session.onVisibility);
    session.timer=setInterval(function(){
      if(theoryReadingSession!==session)return;
      const recentlyActive=Date.now()-session.lastActivity<180000;
      if(document.visibilityState==="visible" && recentlyActive) {
        const viewportHeight=window.innerHeight||0;
        session.parts.forEach(function(part){
          const rect=part.element.getBoundingClientRect();
          const visibleHeight=Math.max(0,Math.min(rect.bottom,viewportHeight)-Math.max(rect.top,0));
          const visibleRatio=Math.max(0,Math.min(1,visibleHeight/Math.max(48,rect.height||0)));
          if(visibleRatio>=0.12 && part.seconds<part.requiredSeconds) {
            part.seconds=Math.min(part.requiredSeconds,part.seconds+visibleRatio);
          }
        });
        session.persistTicks+=1;
        if(session.persistTicks>=5) {
          saveTheoryArticleProgress(session);
          session.persistTicks=0;
        }
      }
    },1000);
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g,function(ch){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
    });
  }
  function save() {
    localStorage.setItem("znarium_grade",String(state.grade));
    localStorage.setItem("znarium_progress",JSON.stringify(state.progress));
    localStorage.setItem("znarium_selected_books",JSON.stringify(state.selectedBooks));
  }
  function notify(message) {
    toast.textContent=message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){toast.classList.remove("show");},2600);
  }
  function subjectById(id) {
    return DATA.subjects.find(function(s){return s.id===id;}) || null;
  }
  function currentSubject() { return subjectById(state.subjectId); }
  function currentUnit() {
    const s=currentSubject();
    return s && s.units[state.unitIndex] ? s.units[state.unitIndex] : null;
  }
  function currentTopic() {
    const u=currentUnit();
    return u && u.topics[state.topicIndex] ? u.topics[state.topicIndex] : null;
  }
  function makeQuizVariant(questionList) {
    const questions=questionList.map(function(original){
      const indices=original.options.map(function(_,i){return i;});
      for(let i=indices.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        const temp=indices[i];indices[i]=indices[j];indices[j]=temp;
      }
      const copy=Object.assign({},original);
      copy.options=indices.map(function(i){return original.options[i];});
      copy.answer=indices.indexOf(original.answer);
      return copy;
    });
    for(let i=questions.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      const temp=questions[i];questions[i]=questions[j];questions[j]=temp;
    }
    return questions;
  }
  function topicKey(subjectId,unitIndex,topicIndex) {
    return subjectId + ":" + unitIndex + ":" + topicIndex;
  }
  function topicIsDone(subjectId,unitIndex,topicIndex) {
    return state.progress.completed.indexOf(topicKey(subjectId,unitIndex,topicIndex))>=0;
  }
  function getStudyBlocks(subject,topic) {
    const topicFocus = {
      "Делители и кратные":[
        "Делитель числа делит его без остатка. Если 24 : 6 = 4, то 6 — делитель 24, а 24 — кратное 6. У числа конечное количество положительных делителей, но бесконечно много положительных кратных.",
        "Для поиска всех делителей удобно проверять пары множителей: 1·24, 2·12, 3·8, 4·6. После √24 пары начнут повторяться, поэтому проверку можно остановить."
      ],
      "Признаки делимости и разложение на простые множители":[
        "Число делится на 2, если последняя цифра чётная; на 5 — если последняя цифра 0 или 5; на 10 — если оканчивается нулём. На 3 и 9 проверяют сумму цифр. На 4 проверяют число из двух последних цифр, на 8 — из трёх последних.",
        "Разложение на простые множители — запись числа в виде произведения простых чисел. Например, 84 = 2·2·3·7. Проверяй разложение умножением всех множителей обратно."
      ],
      "Наибольший общий делитель и наименьшее общее кратное":[
        "НОД — самое большое число, на которое делятся оба исходных числа. НОК — самое маленькое положительное число, которое делится на каждое из них. Эти понятия часто нужны при сокращении дробей и приведении их к общему знаменателю.",
        "Если числа разложены на простые множители, для НОД берут только общие множители в наименьших степенях, а для НОК — все множители, встречающиеся хотя бы в одном разложении, в наибольших степенях."
      ],
      "Обыкновенные дроби и смешанные числа":[
        "Дробь a/b означает, что целое разделили на b равных частей и взяли a таких частей. Знаменатель не может быть равен нулю. Правильная дробь меньше единицы, неправильная не меньше единицы; неправильную дробь можно представить смешанным числом.",
        "Чтобы перевести смешанное число в неправильную дробь, умножь целую часть на знаменатель, прибавь числитель и сохрани знаменатель. Обратно: раздели числитель на знаменатель, частное станет целой частью, остаток — числителем."
      ],
      "Действия с дробями":[
        "Для сложения и вычитания дроби должны иметь общий знаменатель: тогда складывают или вычитают числители, а знаменатель оставляют прежним. При умножении перемножают числители и знаменатели. Деление заменяют умножением на дробь, обратную делителю.",
        "Перед умножением ищи возможность сократить числитель одной дроби со знаменателем другой. Сокращение допустимо только для общих множителей, а не для отдельных слагаемых."
      ],
      "Отношения, пропорции и масштаб":[
        "Отношение a к b — частное a/b при b ≠ 0. Пропорция — равенство двух отношений: a/b = c/d. Основное свойство пропорции: произведение крайних членов равно произведению средних, если знаменатели не равны нулю.",
        "Масштаб 1:n означает, что одна единица длины на изображении соответствует n таким же единицам на местности. Перед вычислением приведи величины к одинаковым единицам: сантиметры нельзя напрямую сравнивать с километрами."
      ],
      "Сокращение и сравнение дробей":[
        "Сократить дробь — разделить числитель и знаменатель на одно и то же ненулевое число. Дробь не меняет значения, потому что числитель и знаменатель уменьшаются во столько же раз. Полностью сокращённая дробь не имеет общего делителя числителя и знаменателя, кроме 1.",
        "При одинаковых знаменателях больше дробь с большим числителем. При одинаковых числителях больше дробь с меньшим положительным знаменателем. В остальных случаях удобно привести дроби к общему знаменателю или сравнить перекрёстные произведения."
      ],
      "Деление дробей и нахождение числа по его дроби":[
        "Чтобы разделить a/b на c/d, умножь первую дробь на обратную второй: a/b · d/c. Делитель не должен быть равен нулю, поэтому дробь, на которую делят, не может быть нулевой.",
        "Если известно, что 3/5 числа равны 24, то сначала находят 1/5: 24 : 3 = 8, затем целое: 8 · 5 = 40. Другой способ — разделить известную часть на дробь, которой она соответствует."
      ],
      "Прямая и обратная пропорциональность":[
        "При прямой пропорциональности увеличение одной величины в несколько раз вызывает такое же увеличение другой; отношение соответствующих значений остаётся постоянным. Пример — стоимость одинаковых товаров при неизменной цене за штуку.",
        "При обратной пропорциональности увеличение одной величины в несколько раз уменьшает другую во столько же раз; произведение соответствующих значений постоянно. Пример — время выполнения одинаковой работы при увеличении числа одинаково производительных работников."
      ],
      "Длина окружности, площадь круга и шар":[
        "Окружность — линия, все точки которой находятся на одинаковом расстоянии от центра. Радиус соединяет центр с точкой окружности, диаметр проходит через центр и равен двум радиусам. Длина окружности C = 2πr = πd.",
        "Круг — часть плоскости внутри окружности. Его площадь S = πr². Не путай длину окружности и площадь круга: первая измеряется единицами длины, вторая — квадратными единицами. Шар является объёмным телом, а сфера — его поверхностью."
      ],
      "Понятие процента":[
        "Процент — одна сотая часть величины: 1% = 0,01 = 1/100. Чтобы найти p% от числа a, умножь a на p/100. Чтобы узнать, сколько процентов число x составляет от числа a, вычисли x/a · 100%.",
        "Чтобы восстановить целое по известной части, раздели эту часть на соответствующую десятичную дробь. Например, если 18 — это 30% целого, целое равно 18 : 0,3 = 60. Всегда проверяй, что найденный процент относится к правильной исходной величине."
      ],
      "Положительные и отрицательные числа":[
        "Положительные числа расположены справа от нуля, отрицательные — слева. Ноль не является ни положительным, ни отрицательным. На координатной прямой число правее другого всегда больше.",
        "Модуль числа — расстояние от него до нуля: |−7| = 7 и |7| = 7. Противоположные числа имеют одинаковые модули и разные знаки; их сумма равна нулю."
      ],
      "Сложение и вычитание рациональных чисел":[
        "При сложении чисел с одинаковыми знаками сложи модули и оставь общий знак. При разных знаках вычти меньший модуль из большего и поставь знак числа с большим модулем. Сумма противоположных чисел равна нулю.",
        "Вычитание рационального числа замени сложением противоположного: a − b = a + (−b). Это особенно помогает при вычитании отрицательного числа: 5 − (−3) = 5 + 3."
      ],
      "Умножение и деление рациональных чисел":[
        "При умножении и делении чисел с одинаковыми знаками результат положительный, с разными — отрицательный. Сначала определи знак, затем выполни действие с модулями.",
        "Делить на ноль нельзя. Ноль, разделённый на ненулевое число, равен нулю. Для проверки деления умножь частное на делитель: должно получиться делимое."
      ],
      "Числовые и буквенные выражения":[
        "Числовое выражение содержит числа и знаки действий; буквенное содержит переменные. Значение буквенного выражения зависит от значений переменных. Подстановка означает замену каждой буквы указанным числом с обязательными скобками для отрицательных значений.",
        "Порядок действий: сначала скобки, затем степени (если они есть), умножение и деление слева направо, затем сложение и вычитание слева направо. Записывай промежуточные шаги, чтобы не потерять знак."
      ],
      "Уравнения и координатная плоскость":[
        "Уравнение — равенство с неизвестным. Его корень — значение переменной, при котором равенство верно. Решить уравнение означает найти все его корни или доказать, что их нет.",
        "Координатная плоскость образована двумя перпендикулярными координатными осями. Точка задаётся парой (x; y): сначала откладывают абсциссу по горизонтали, затем ординату по вертикали."
      ],
      "Диаграммы и геометрические величины":[
        "Столбчатая диаграмма сравнивает значения по высоте столбцов, круговая показывает доли целого, линейная помогает увидеть изменение величины. Перед чтением проверь подписи, единицы измерения, масштаб и легенду.",
        "Периметр — сумма длин границ фигуры; площадь измеряет размер её поверхности. Периметр выражают в единицах длины, площадь — в квадратных единицах. Не смешивай сантиметры и квадратные сантиметры."
      ],
      "Раскрытие скобок, коэффициент и подобные слагаемые":[
        "При раскрытии скобок перед которыми стоит плюс знаки слагаемых сохраняются. Если перед скобками минус, знаки всех слагаемых внутри меняются на противоположные. При умножении скобки на число каждый член скобок умножается на это число.",
        "Коэффициент — числовой множитель при переменной: в −5x коэффициент равен −5, а в x коэффициент равен 1. Подобные слагаемые имеют одинаковую буквенную часть; складывают их коэффициенты, буквенную часть сохраняют."
      ],
      "Линейные уравнения и проверка корня":[
        "В простейшем линейном уравнении ax + b = c сначала перенеси свободные слагаемые, затем раздели обе части на коэффициент при x, если он не равен нулю. Каждое преобразование должно сохранять равенство.",
        "Проверка обязательна: подставь найденное значение в исходное уравнение, а не только в последнюю строку решения. Если левая и правая части совпали, значение действительно является корнем."
      ],
      "Параллельные и перпендикулярные прямые. Графики":[
        "Параллельные прямые в одной плоскости не пересекаются. Перпендикулярные прямые пересекаются под прямым углом 90°. При работе с чертежом отмечай прямой угол специальным квадратным значком, а параллельность — одинаковыми стрелками.",
        "График показывает зависимость между величинами. Чтобы построить его, выбери масштаб осей, составь таблицу значений, нанеси точки и проверь, какой вид имеет зависимость. Оси и единицы измерения должны быть подписаны."
      ],
      "Литературный язык и речь":[
        "Литературный язык — обработанная и нормированная форма национального языка. Норма регулирует произношение, ударение, выбор слов, образование форм, построение предложений, написание и пунктуацию. Нормы меняются постепенно, поэтому в спорных случаях сверяются со словарём или справочником.",
        "Речь — конкретное использование языка. Она бывает устной и письменной, диалогической и монологической. Выбор слов и интонации зависит от адресата, цели, ситуации общения и стиля."
      ],
      "Словообразование и морфемный состав":[
        "Морфемный состав показывает, из каких значимых частей состоит слово: корня, приставки, суффикса и окончания. Основа — часть слова без окончания. Не каждое слово содержит все морфемы; у неизменяемых слов окончания нет.",
        "Однокоренные слова имеют общий корень и связаны по смыслу, но могут относиться к разным частям речи. Формы одного слова отличаются грамматическими окончаниями, но сохраняют лексическое значение: лес, леса, лесом."
      ],
      "Разряды и грамматические признаки существительного":[
        "Имя существительное обозначает предмет в широком смысле и отвечает на вопросы кто? что? Постоянные признаки: собственное или нарицательное, одушевлённое или неодушевлённое, род, склонение. Непостоянные признаки: число и падеж.",
        "Собственные имена называют отдельные объекты и обычно пишутся с заглавной буквы. Нарицательные называют целый класс предметов. Одушевлённость определяется не только смыслом, но и грамматическими формами винительного падежа."
      ],
      "Склонение и разносклоняемые существительные":[
        "Склонение — изменение существительного по падежам и числам. К первому склонению относятся существительные женского и мужского рода с окончаниями -а/-я; ко второму — мужского рода с нулевым окончанием и среднего рода на -о/-е; к третьему — существительные женского рода с мягким знаком на конце.",
        "К разносклоняемым относятся десять существительных на -мя и слово путь. У них особые падежные формы: например, времени, именем, о пути. В родительном, дательном и предложном падежах слов на -мя появляется суффикс -ен-."
      ],
      "Несклоняемые существительные и общий род":[
        "Несклоняемые существительные не изменяются по падежам: метро, пальто, такси, кенгуру. Их род часто определяется по значению и контексту; у названий неодушевлённых предметов род обычно закреплён словарём.",
        "Существительные общего рода могут обозначать человека любого пола: умница, плакса, сирота. Согласование зависит от того, о ком говорится: этот умница, эта умница."
      ],
      "Словообразование имён существительных":[
        "Существительные образуются приставочным, суффиксальным, приставочно-суффиксальным способом, сложением основ и переходом слов из одной части речи в другую. Чтобы определить способ, сравни производящее слово и новое слово.",
        "Суффиксальный способ добавляет суффикс, приставочный — приставку. При сложении могут соединяться основы с помощью соединительных гласных о/е: пароход, земледелие. Не путай морфемный состав готового слова и способ его образования."
      ],
      "Морфологический разбор существительного":[
        "Разбор начинай с части речи и общего значения. Затем поставь слово в начальную форму — именительный падеж единственного числа, если это возможно, — и укажи постоянные признаки: собственное/нарицательное, одушевлённое/неодушевлённое, род, склонение.",
        "После этого укажи непостоянные признаки в контексте: падеж и число. Заверши синтаксической ролью. Не определяй падеж по одному вопросу: используй предлог, связь с другими словами и значение предложения."
      ],
      "Разряды прилагательных":[
        "Качественные прилагательные обозначают признак, который может проявляться в разной степени: высокий, тёплый. От них часто образуются степени сравнения и краткая форма. Относительные указывают на материал, время, место или назначение: деревянный, зимний.",
        "Притяжательные прилагательные указывают на принадлежность: мамин, лисий. Разряд определяют по значению в конкретном контексте: некоторые слова могут переходить из одного разряда в другой."
      ],
      "Степени сравнения и краткая форма":[
        "Сравнительная степень показывает, что признак выражен сильнее или слабее: быстрее, более интересный. Превосходная степень обозначает наивысшую степень признака: быстрейший, самый интересный. Нельзя соединять простую и составную формы неправильно: более красивее — ошибка.",
        "Краткая форма качественного прилагательного отвечает на вопрос каков? какова? каково? каковы? Она изменяется по родам и числам, но не по падежам и обычно выступает сказуемым: задача трудна."
      ],
      "Морфологический разбор прилагательного":[
        "Начальная форма прилагательного — мужской род, единственное число, именительный падеж. Постоянный признак — разряд по значению. Непостоянные признаки — полная или краткая форма, степень сравнения, род, число и падеж там, где они выражены.",
        "Синтаксическая роль чаще всего определение, но прилагательное может входить в состав сказуемого. Всегда анализируй форму в предложении, а не изолированное слово."
      ],
      "Количественные и порядковые числительные":[
        "Количественные числительные обозначают количество и отвечают на вопрос сколько? Порядковые обозначают порядок при счёте и отвечают на вопрос который? Количественные делятся на целые, дробные и собирательные.",
        "При склонении составных количественных числительных изменяются все слова, а в составных порядковых обычно изменяется только последнее. В сочетании с существительным числительное управляет его падежной формой: пять книг, к пяти книгам."
      ],
      "Разряды местоимений и их правописание":[
        "Местоимения указывают на предметы, признаки или количество, но не называют их. Разряды: личные, возвратное, притяжательные, указательные, вопросительные, относительные, неопределённые, отрицательные и определительные.",
        "В отрицательных и неопределённых местоимениях под ударением пишется не-, без ударения — ни- в соответствующих моделях: некого, никого. Если между приставкой и местоимением стоит предлог, пишутся три слова: не у кого, ни с кем."
      ],
      "Вид, переходность и возвратность глагола":[
        "Вид показывает характер протекания действия: несовершенный отвечает на вопрос что делать? и обозначает процесс или повторяемость; совершенный — что сделать? и представляет действие как достигшее результата или целостное событие.",
        "Переходные глаголы сочетаются с прямым дополнением в винительном падеже без предлога: читать книгу. Возвратные глаголы имеют постфикс -ся/-сь: умываться, улыбнуться. Возвратность не всегда означает действие на самого себя."
      ],
      "Наклонения, времена и спряжение":[
        "Изъявительное наклонение сообщает о действии, которое рассматривается как реальное; повелительное выражает просьбу или приказ; условное — действие при условии и образуется с частицей бы/б и формой прошедшего времени.",
        "В настоящем и будущем времени личные окончания зависят от спряжения. Ко II спряжению относятся большинство глаголов на -ить, кроме брить, стелить и ряда исключений; к I — остальные, включая исключения II спряжения: гнать, держать, дышать, слышать и другие."
      ],
      "Безличные и разноспрягаемые глаголы":[
        "Безличные глаголы обозначают действие или состояние без действующего лица: темнеет, знобит, не спится. В предложении они обычно выступают сказуемым, а подлежащего нет и быть не может.",
        "Разноспрягаемые глаголы хотеть и бежать имеют окончания разных типов спряжения. Особые формы есть у глаголов есть и дать и их производных: ем, ешь, едят; дам, дашь, дадут."
      ],
      "Морфологический разбор глагола":[
        "Начальная форма глагола — инфинитив, отвечающий на вопрос что делать? или что сделать? Постоянные признаки: вид, переходность, возвратность, спряжение. Непостоянные: наклонение, время, лицо и число; в прошедшем времени указывается род в единственном числе.",
        "При разборе сначала найди инфинитив, затем установи признаки и форму в предложении. Синтаксическая роль чаще всего сказуемое, но инфинитив может быть и другим членом предложения."
      ]
    };
    const blocks=[];
    const stored=Array.isArray(topic.studyBlocks)?topic.studyBlocks:[];
    stored.forEach(function(block,index){
      if(typeof block==="string"&&block.trim()){
        blocks.push({
          id:"source-block-"+index,
          title:"Материал по теме: "+topic.title,
          sectionTitle:topic.title,
          text:[block.trim()],
          kind:"theory"
        });
      } else if(block&&typeof block==="object"){
        blocks.push(block);
      }
    });

    const plainText=function(value){
      if(Array.isArray(value))return value.map(function(item){return String(item||"").trim();}).filter(Boolean);
      if(typeof value==="string")return value.split(/(?<=[.!?])\s+/).map(function(item){return item.trim();}).filter(Boolean);
      return [];
    };
    const normalize=function(value){
      return String(value||"").toLocaleLowerCase("ru").replace(/ё/g,"е").replace(/\s+/g," ").replace(/[«»„“”"'.,:;!?()[\]{}]/g,"").trim();
    };
    const existingText=normalize(blocks.map(function(block){
      const sections=Array.isArray(block.sections)?block.sections.map(function(section){
        return [section.title,section.paragraphs,section.text,section.bullets,section.callout].flat(Infinity).join(" ");
      }).join(" "):"";
      return [block.title,block.summary,block.text,sections].join(" ");
    }).join(" "));
    const core=plainText(topic.theory);
    if(core.length){
      const coreText=normalize(core.join(" "));
      if(coreText&&existingText.indexOf(coreText)===-1){
        blocks.push({
          id:"topic-core-"+String(subject.id||"subject")+"-"+String(topic.id||topic.title||"").replace(/\W+/g,"-").toLowerCase(),
          title:"Основная теория: "+topic.title,
          summary:core[0],
          sectionTitle:"Ключевые понятия и объяснение",
          text:core,
          kind:"theory"
        });
      }
    }

    const focus=topicFocus[topic.title];
    if(Array.isArray(focus)&&focus.length){
      blocks.push({
        id:"topic-focus-"+String(subject.id||"subject")+"-"+String(topic.id||topic.title||"").replace(/\W+/g,"-").toLowerCase(),
        title:"Важные детали темы: "+topic.title,
        summary:focus[0],
        sectionTitle:"Что важно понять",
        text:focus,
        kind:"theory"
      });
    }

    const example=String(topic.example||"").trim();
    const normalizedExample=normalize(example);
    const hasUsefulExample=example.length>35&&!/для этой темы пример будет добавлен|пример будет добавлен отдельно|подставь пример из основного объяснения/i.test(example);
    const allCurrentText=normalize(blocks.map(function(block){
      const sections=Array.isArray(block.sections)?block.sections.map(function(section){
        return [section.title,section.paragraphs,section.text,section.bullets,section.callout].flat(Infinity).join(" ");
      }).join(" "):"";
      return [block.title,block.summary,block.text,sections,block.example&&block.example.text].join(" ");
    }).join(" "));
    if(hasUsefulExample&&allCurrentText.indexOf(normalizedExample)===-1){
      blocks.push({
        id:"topic-example-"+String(subject.id||"subject")+"-"+String(topic.id||topic.title||"").replace(/\W+/g,"-").toLowerCase(),
        title:"Пример по теме: "+topic.title,
        summary:"Разбираем конкретную ситуацию, в которой применяется материал этой темы.",
        sectionTitle:"Условие и ход разбора",
        text:[example],
        kind:"practice"
      });
    }
    return blocks;
  }
  function getTheoryArticles(subject,unitIndex,topicIndex,topic) {
    const inferKind=function(id,title){
      const label=String(id||"")+" "+String(title||"");
      if(/error|mistake|memory|self|check|review|ошибк|самопроверк|запомин|повторен|итог|вывод|повтори/i.test(label))return "review";
      if(/example|step|application|worked|practice|analysis|listening|design|progress|project|planning|алгоритм|пример|применен|практик|разбор|решени|анализ|слуша|сравнен|проект|планирован|защит|составлен|организ|прогресс|создан/i.test(label))return "practice";
      return "theory";
    };
    const key=subject.id+":"+unitIndex+":"+topicIndex;
    const topicDiagramByKey={
      "english:0:0":"english-family-map","english:0:1":"english-personal-map","english:0:2":"english-country-map",
      "english:1:0":"english-celebration-map","english:1:1":"english-home-map","english:1:2":"english-directions-map",
      "english:2:0":"english-road-map","english:2:1":"english-transport-map","english:2:2":"english-comparison-map",
      "english:3:0":"english-routine-map","english:3:1":"english-suggestion-map","english:3:2":"english-day-map",
      "english:4:0":"english-festive-map","english:4:1":"english-invitation-map","english:4:2":"english-special-days-map",
      "english:5:0":"english-hobby-map","english:5:1":"english-sport-map","english:5:2":"english-leisure-map",
      "english:6:0":"english-past-map","english:6:1":"english-halloween-map","english:6:2":"english-biography-map",
      "english:7:0":"english-rules-map","english:7:1":"english-shall-map","english:7:2":"english-imperative-map",
      "english:8:0":"english-food-map","english:8:1":"english-menu-map","english:8:2":"english-recipe-map",
      "english:9:0":"english-future-map","english:9:1":"english-weather-map","english:9:2":"english-weekend-map"
    };
    const library=window.ZNARIUM_THEORY_LIBRARY||{};
    const authored=Array.isArray(library[key])?library[key]:[];
    const deepLibrary=window.ZNARIUM_DEEP_THEORY||{};
    const deep=Array.isArray(deepLibrary[key])?deepLibrary[key]:[];

    const generated=getStudyBlocks(subject,topic).map(function(block,index){
      const rawText=Array.isArray(block.text)?block.text:
        (typeof block.text==="string"?[block.text]:[]);
      const sections=Array.isArray(block.sections)&&block.sections.length
        ?block.sections.map(function(section){
          return {
            title:section.title||block.sectionTitle||block.title||topic.title,
            paragraphs:Array.isArray(section.paragraphs)?section.paragraphs:
              (Array.isArray(section.text)?section.text:[String(section.text||"")]).filter(Boolean),
            bullets:Array.isArray(section.bullets)?section.bullets:undefined,
            callout:section.callout||undefined
          };
        })
        :[{title:block.sectionTitle||block.title||topic.title,paragraphs:rawText}];
      const paragraphs=sections.reduce(function(all,section){
        return all.concat(section.paragraphs||[]);
      },[]);
      return Object.assign({},block,{
        id:block.id||("topic-material-"+index),
        title:block.title||("Материал по теме: "+topic.title),
        summary:block.summary||paragraphs[0]||"",
        sections:sections,
        example:block.example||null,
        diagram:block.diagram||(index===0?topicDiagramByKey[key]||null:null),
        takeaway:block.takeaway||block.conclusion||"",
        kind:block.kind||inferKind(block.id,block.title)
      });
    });

    const candidates=authored.concat(deep,generated);
    const seenIds=Object.create(null);
    const seenBodies=Object.create(null);
    const articles=[];
    const normalize=function(value){
      return String(value||"").toLocaleLowerCase("ru")
        .replace(/ё/g,"е")
        .replace(/\s+/g," ")
        .replace(/[«»„“”"'.,:;!?()[\]{}]/g,"")
        .trim();
    };
    candidates.forEach(function(source,index){
      if(!source||typeof source!=="object")return;
      const article=Object.assign({},source);
      article.id=String(article.id||("topic-article-"+index));
      if(seenIds[article.id])return;
      article.title=String(article.title||("Материал по теме: "+topic.title));
      article.sections=Array.isArray(article.sections)?article.sections:[];
      article.sections=article.sections.map(function(section){
        return Object.assign({},section,{
          title:section.title||article.title,
          paragraphs:Array.isArray(section.paragraphs)?section.paragraphs:
            (Array.isArray(section.text)?section.text:[String(section.text||"")]).filter(Boolean)
        });
      });
      const body=normalize(article.sections.map(function(section){
        return [section.paragraphs,section.bullets,section.callout,section.table&&section.table.headers,section.table&&section.table.rows].flat(Infinity).join(" ");
      }).concat([
        article.example&&article.example.text,
        article.takeaway,
        article.keyTerms
      ]).join(" "));
      if(body.length<24)return;
      if(seenBodies[body])return;
      seenIds[article.id]=true;
      seenBodies[body]=true;
      const firstParagraph=(article.sections||[]).reduce(function(all,section){return all.concat(section.paragraphs||[]);},[])[0]||"";
      article.summary=String(article.summary||firstParagraph).trim();
      if(article.summary.length>190)article.summary=article.summary.slice(0,187).trimEnd()+"…";
      article.kind=article.kind||inferKind(article.id,article.title);
      if(!article.summary&&article.takeaway)article.summary=String(article.takeaway);
      articles.push(article);
    });
    const diagramBySubject={
      math:"math-map",russian:"language-map",english:"english-map",
      literature:"literature-map","history-russia":"history-map",
      "world-history":"history-map",geography:"geography-map",
      biology:"biology-map",art:"art-map",music:"music-map",
      technology:"technology-map",pe:"pe-map"
    };
    if(articles.length&&!articles[0].diagram){
      articles[0].diagram=topicDiagramByKey[key]||diagramBySubject[subject.id]||"study-map";
    }
    return articles;
  }
  function renderTheoryDiagram(diagramId) {
    if(!diagramId)return "";
    const diagrams={
      "math-map":{
        title:"Как работать с математическим материалом",
        nodes:[["Условие","Выдели данные и вопрос"],["Правило","Выбери нужное свойство или формулу"],["Решение","Выполни действия по порядку"],["Проверка","Оцени ответ и проверь вычисления"]],
        caption:"От понимания условия к обоснованному результату."
      },
      "language-map":{
        title:"Как анализировать языковое явление",
        nodes:[["Контекст","Прочитай слово или предложение"],["Признак","Найди нужную языковую особенность"],["Правило","Определи подходящее правило"],["Применение","Объясни написание или форму"]],
        caption:"Языковое правило лучше проверять на примере в контексте."
      },
      "english-map":{
        title:"Как строится языковая практика",
        nodes:[["Ситуация","Пойми, о чём нужно сказать"],["Модель","Выбери выражение или грамматическую форму"],["Пример","Составь собственную фразу"],["Общение","Используй её в подходящем контексте"]],
        caption:"Слова и грамматика закрепляются через осмысленное использование."
      },
      "history-map":{
        title:"Как разбирать историческое событие",
        nodes:[["Предпосылки","Что происходило раньше"],["Событие","Что именно произошло"],["Последствия","Что изменилось после"],["Оценка","Почему событие важно"]],
        caption:"Исторические факты связываются в причинно-следственную цепочку."
      },
      "geography-map":{
        title:"Как изучать географический объект",
        nodes:[["Положение","Где расположен объект"],["Особенности","Каковы его свойства"],["Причины","Почему они возникли"],["Связи","Как объект влияет на другие процессы"]],
        caption:"Место, природные условия и взаимосвязи помогают объяснить географию."
      },
      "biology-map":{
        title:"Как объяснять биологический процесс",
        nodes:[["Структура","Какие части участвуют"],["Функция","Что делает каждая часть"],["Процесс","Как они взаимодействуют"],["Результат","К чему приводит взаимодействие"]],
        caption:"В биологии строение часто помогает понять функцию."
      },
      "literature-map":{
        title:"Как анализировать произведение",
        nodes:[["Текст","Найди эпизод или деталь"],["Наблюдение","Определи, что изображено"],["Смысл","Объясни авторский приём"],["Вывод","Подкрепи мысль текстом"]],
        caption:"Вывод об авторском замысле должен опираться на текст."
      },
      "art-map":{
        title:"Как анализировать художественную работу",
        nodes:[["Наблюдение","Заметь детали и композицию"],["Средства","Определи цвет, форму и ритм"],["Впечатление","Объясни их действие"],["Интерпретация","Сформулируй обоснованный вывод"]],
        caption:"Визуальный анализ соединяет наблюдение и объяснение."
      },
      "music-map":{
        title:"Как слушать и анализировать музыку",
        nodes:[["Слушание","Заметь характер произведения"],["Средства","Определи темп, ритм и динамику"],["Изменения","Проследи развитие музыки"],["Вывод","Объясни созданное впечатление"]],
        caption:"Музыкальное впечатление можно раскрыть через выразительные средства."
      },
      "technology-map":{
        title:"Как выполнять практический проект",
        nodes:[["Задача","Определи цель и требования"],["План","Подбери материалы и инструменты"],["Работа","Выполни этапы безопасно"],["Оценка","Проверь качество результата"]],
        caption:"Планирование и проверка делают практическую работу осознанной."
      },
      "pe-map":{
        title:"Как организовать физическую нагрузку",
        nodes:[["Подготовка","Оцени самочувствие и разомнись"],["Техника","Выполняй движение правильно"],["Нагрузка","Соблюдай подходящий темп"],["Восстановление","Заверши упражнение спокойно"]],
        caption:"Безопасная нагрузка учитывает технику, состояние и восстановление."
      },
      "study-map":{
        title:"Как освоить новую тему",
        nodes:[["Понять","Разберись в ключевой идее"],["Увидеть","Изучи конкретный пример"],["Применить","Выполни задание самостоятельно"],["Проверить","Объясни, почему ответ верен"]],
        caption:"Надёжное понимание складывается из объяснения, примера и самостоятельной работы."
      }
    };
    let diagram=diagrams[diagramId];
    if(!diagram&&String(diagramId).indexOf("english-")===0)diagram=diagrams["english-map"];
    if(!diagram&&String(diagramId).indexOf("history-")===0)diagram=diagrams["history-map"];
    if(!diagram&&String(diagramId).indexOf("biology-")===0)diagram=diagrams["biology-map"];
    if(!diagram)diagram=diagrams["study-map"];
    const nodes=diagram.nodes.map(function(node,index){
      return (index?'<span class="scheme-arrow" aria-hidden="true">→</span>':"")+
        '<div class="scheme-node '+(index===1?'scheme-node-accent':'')+'"><b>'+esc(node[0])+'</b><small>'+esc(node[1])+'</small></div>';
    }).join("");
    return '<figure class="original-scheme" aria-label="'+esc(diagram.title)+'"><figcaption>'+esc(diagram.title)+'</figcaption><div class="scheme-flow">'+nodes+'</div><div class="scheme-caption">'+esc(diagram.caption)+'</div></figure>';
  }
  function renderTheoryArticle(article,index,total,subject,unitIndex,topicIndex,articles) {
    const kindLabels={theory:"ТЕОРИЯ И ПОНЯТИЯ",practice:"ПРИМЕНЕНИЕ И ПРИМЕРЫ",review:"ЗАКРЕПЛЕНИЕ"};
    const kind=String(article.kind||"theory");
    const sections=(article.sections||[]).map(function(section,sectionIndex){
      const paragraphs=(section.paragraphs||[]).filter(Boolean).map(function(p){return '<p>'+esc(p)+'</p>';}).join("");
      const bullets=Array.isArray(section.bullets)&&section.bullets.length
        ?'<ul class="theory-bullets">'+section.bullets.map(function(item){return '<li>'+esc(item)+'</li>';}).join("")+'</ul>':'';
      const callout=section.callout
        ?'<div class="theory-callout"><span>ВАЖНО</span><p>'+esc(section.callout)+'</p></div>':'';
      const table=section.table&&Array.isArray(section.table.rows)
        ?'<div class="theory-comparison"><table><thead><tr>'+(section.table.headers||[]).map(function(cell){return '<th>'+esc(cell)+'</th>';}).join("")+'</tr></thead><tbody>'+section.table.rows.map(function(row){return '<tr>'+row.map(function(cell){return '<td>'+esc(cell)+'</td>';}).join("")+'</tr>';}).join("")+'</tbody></table></div>':'';
      return '<section class="theory-section"><div class="theory-section-heading"><span>'+String(sectionIndex+1).padStart(2,"0")+'</span><h3>'+esc(section.title||article.title)+'</h3></div>'+paragraphs+bullets+table+callout+'</section>';
    }).join("");
    const example=article.example
      ?'<section class="theory-example"><div class="eyebrow">ПРИМЕР ИЗ ПРАКТИКИ</div><h3>'+esc(article.example.title||"Пример")+'</h3><p>'+esc(article.example.text||"")+'</p></section>':'';
    const takeaway=article.takeaway
      ?'<aside class="theory-takeaway"><div class="eyebrow">ГЛАВНОЕ</div><p>'+esc(article.takeaway)+'</p></aside>':'';
    const keyTerms=Array.isArray(article.keyTerms)&&article.keyTerms.length
      ?'<div class="theory-key-terms">'+article.keyTerms.map(function(term){return '<span>'+esc(term)+'</span>';}).join("")+'</div>':'';
    const next=articles[index+1];
    const nextButton=next
      ?'<button type="button" class="btn" data-open-theory="'+esc(next.id)+'">Следующий материал →</button>'
      :'<button class="btn soft" data-back-theory="1">Все материалы темы</button>';

    return '<div class="theory-article-head"><button type="button" class="back-link" data-back-theory="1">← Все материалы темы</button><div class="theory-article-meta"><span class="eyebrow">'+esc(kindLabels[kind]||kindLabels.theory)+'</span><span class="theory-article-counter">МАТЕРИАЛ '+(index+1)+' ИЗ '+total+'</span></div><h2>'+esc(article.title)+'</h2>'+(article.summary?'<p>'+esc(article.summary)+'</p>':'')+keyTerms+'</div>'+
      '<div class="theory-reading-content" data-theory-reading-body>'+renderTheoryDiagram(article.diagram)+'<div class="theory-article-body">'+sections+example+takeaway+'</div></div>'+

      '<div class="theory-article-footer"><button class="btn outline" data-back-theory="1">← К списку теории</button>'+nextButton+'</div>';
  }
  function renderTheoryLibrary(articles,subject,unitIndex,topicIndex) {
    const classify=function(article){
      const explicit=String(article.kind||"").toLowerCase();
      if(explicit==="practice"||explicit==="application")return "practice";
      if(explicit==="review"||explicit==="recall")return "review";
      if(explicit==="theory"||explicit==="concept")return "theory";
      const key=String(article.id||"")+" "+String(article.title||"");
      if(/error|mistake|memory|self|check|review|ошибк|самопроверк|запомин|повторен|итог|вывод|повтори/i.test(key))return "review";
      if(/example|step|application|worked|practice|analysis|listening|design|progress|project|planning|алгоритм|пример|применен|практик|разбор|решени|анализ|слуша|сравнен|проект|планирован|защит|составлен|организ|прогресс|создан/i.test(key))return "practice";
      return "theory";
    };
    const groups=[
      {id:"theory",title:"Теория и понятия",tag:"ТЕОРИЯ"},
      {id:"practice",title:"Алгоритмы и примеры",tag:"ПРИМЕНЕНИЕ"},
      {id:"review",title:"Закрепление",tag:"ЗАКРЕПЛЕНИЕ"}
    ];
    const card=function(article,index,tag){
      return '<button type="button" class="theory-library-card" data-open-theory="'+esc(article.id)+'">'+
        '<span class="theory-library-number">'+String(index+1).padStart(2,"0")+'</span>'+
        '<span class="theory-library-copy"><span class="theory-card-kind">'+tag+'</span><strong>'+esc(article.title)+'</strong><small>'+esc(article.summary||"")+'</small></span>'+
        '<span class="theory-card-arrow">→</span></button>';
    };
    const body=groups.map(function(group){
      const items=articles.filter(function(article){return classify(article)===group.id;});
      if(!items.length)return "";
      return '<section class="theory-group"><div class="theory-group-head"><h2>'+group.title+'</h2><span class="theory-group-count">'+items.length+'</span></div>'+
        '<div class="theory-library-grid">'+items.map(function(article,index){return card(article,index,group.tag);}).join("")+'</div></section>';
    }).join("");
    return '<div class="theory-library-list">'+body+'</div>';
  }

  function setPage(page) {
    state.page=page;
    document.getElementById("sidebar").classList.remove("open");
    render();
  }
  function chooseGrade(grade) {
    if (Number(grade)!==6) {
      notify("Пока полностью подготовлен только 6 класс. Остальные классы появятся после подготовки учебных программ.");
      return;
    }
    state.grade=6;
    state.subjectId=null;
    state.unitIndex=0;
    state.topicIndex=0;
    state.page="courses";
    save();
    render();
  }
  function chooseSubject(id) {
    if(!subjectById(id))return;
    state.subjectId=id;
    state.unitIndex=0;
    state.topicIndex=0;
    state.selectedTheoryArticle=null;
    state.page="books";
    render();
  }
  function openUnit(index) {
    state.unitIndex=index;
    state.page="unit";
    render();
  }
  function openTopic(unitIndex,topicIndex) {
    state.unitIndex=unitIndex;
    state.topicIndex=topicIndex;
    state.lessonTab="theory";
    state.selectedTheoryArticle=null;
    state.page="lesson";
    render();
  }
  function bookCover(book, small) {
    const title=esc(book.title);
    const category=String(book.category||"").toLowerCase();
    const isRegional=category.indexOf("региональный учебник")!==-1;
    const isDnkr=book.id==="dnkr-2027" || /духовно-нравственной культуры россии/i.test(book.title||"");
    let fallback='';
    if(!book.cover && (isRegional || isDnkr)) {
      const palettes=[
        ["#183e50","#397b83","#d8c99a"],["#403a70","#756db0","#d9c4ed"],
        ["#315745","#78a18b","#ded09b"],["#704638","#b87559","#f0d1a2"],
        ["#264c75","#5d87a8","#d2dfa9"],["#4b506d","#8797aa","#edc38e"],
        ["#63455f","#a67891","#ead0b3"],["#354f69","#5e9ba1","#e2c58a"]
      ];
      let hash=0;
      const key=String(book.id||book.title||"znarium");
      for(let i=0;i<key.length;i++) hash=(hash*31+key.charCodeAt(i))>>>0;
      const palette=isDnkr?["#25405f","#6e779d","#edcf92"]:palettes[hash%palettes.length];
      const match=String(book.title||"").match(/^История нашего края\.\s*([^.]*)/i);
      const region=match?match[1]:"История региона";
      const heading=isRegional?"История нашего края":"Духовно-нравственная культура России";
      const subheading=isRegional?region:"Россия";
      const kicker=isRegional?"РЕГИОНАЛЬНАЯ ИСТОРИЯ":"НОВЫЙ ШКОЛЬНЫЙ ПРЕДМЕТ";
      const edition=isDnkr?"ПЛАН ИЗДАНИЯ · 2027/28":"УЧЕБНАЯ СЕРИЯ";
      fallback='<div class="cover-fallback cover-generated '+(isDnkr?'cover-generated-dnkr':'cover-generated-regional')+'" style="--cover-a:'+palette[0]+';--cover-b:'+palette[1]+';--cover-accent:'+palette[2]+'">'+
        '<div class="cover-generated-top"><span class="cover-generated-brand">ЗНАРИУМ</span><span class="cover-generated-kicker">'+kicker+'</span></div>'+
        '<div class="cover-generated-art" aria-hidden="true"><i></i><b></b><em></em></div>'+
        '<div class="cover-generated-title"><strong>'+esc(heading)+'</strong><span>'+esc(subheading)+'</span></div>'+
        '<div class="cover-generated-bottom"><div class="cover-generated-grade"><strong>6</strong><span>КЛАСС</span></div><small class="cover-generated-edition">'+edition+'</small></div>'+
        '<small class="cover-generated-disclaimer">МАКЕТ «ЗНАРИУМА» · НЕ ОБЛОЖКА ИЗДАТЕЛЯ</small></div>';
    } else {
      fallback='<div class="cover-fallback"'+(book.cover?' hidden':'')+'><span>З</span><b>'+title+'</b><small>'+esc(book.publisher||"Знариум")+'</small></div>';
    }
    const cover=book.cover ? '<img src="'+esc(book.cover)+'" alt="'+title+'" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">' : '';
    return '<div class="book-cover '+(small?'book-cover-small':'')+' '+(!book.cover?'fallback-only':'')+'">'+cover+fallback+'</div>';
  }
  function booksFor(subject) {
    return [subject.book].concat(subject.book.alternatives || []);
  }
  function activeBook(subject) {
    const id=state.selectedBooks[subject.id];
    if(subject.id==="english"&&id==="english-advanced")return subject.book;
    return booksFor(subject).find(function(book){return (book.id||"main")===id;}) || subject.book;
  }
  function chooseBook(subjectId,bookId) {
    const subject=subjectById(subjectId);
    if(!subject)return;
    if(subjectId==="english"&&bookId==="english-advanced"){
      notify("Для углублённой линии «Звёздный английский» ещё готовится отдельная программа. Сейчас доступен базовый Spotlight 6.");
      return;
    }
    const available=booksFor(subject).find(function(book){return (book.id||"main")===bookId;});
    if(!available)return;
    state.selectedBooks[subjectId]=bookId;
    state.unitIndex=0;
    state.topicIndex=0;
    state.selectedTheoryArticle=null;
    state.lessonTab="theory";
    state.page="subject";
    save();
    render();
  }
  function curriculumForBook(book) {
    return BOOK_MAP.books.find(function(item){return item.id && item.id===book.id;}) ||
      BOOK_MAP.books.find(function(item){return item.title===book.title;}) || null;
  }
  function curriculumStatus(book) {
    const entry=curriculumForBook(book);
    if(!entry)return {entry:null,label:"Содержание ещё не перенесено",count:0,detail:"Нет отдельной карты этого учебника."};
    const count=(entry.units||[]).reduce(function(n,u){return n+(u.topics||[]).length;},0);
    const labels={
      "course-outline-linked":"Связан с тематическим планом курса",
      "draft-outline-needs-book-toc":"Черновой план · нужна сверка с оглавлением",
      "framework-only-needs-regional-toc":"Есть федеральная рамка · нужно региональное оглавление",
      "future-course-awaiting-approved-program":"Ожидает утверждённой программы"
    };
    return {entry:entry,label:labels[entry.status]||"Требует проверки",count:count,detail:entry.outlineSource||""};
  }
  function libraryCard(subjectName,book,subjectId) {
    const isActive=subjectId && activeBook(subjectById(subjectId))===book;
    const curriculum=curriculumStatus(book);
    const badge=isActive?'<span class="pill">Выбран</span>':'<span class="pill">'+esc(subjectName)+'</span>';
    const action=subjectId
      ? '<button class="btn '+(isActive?'outline':'soft')+' small" data-book-choice="'+esc(subjectId)+'::'+esc(book.id||"main")+'">'+(isActive?'Выбран для курса':'Выбрать для курса')+'</button>'
      : '<a class="btn soft small" href="'+esc(book.source)+'" target="_blank" rel="noopener noreferrer">Открыть источник ↗</a>';
    const coverNote=book.cover?'':'<div class="book-meta-row cover-note">Авторский макет «Знариума» · оригинал издателя не подтверждён</div>';
    return '<article class="library-card">'+bookCover(book,false)+'<div class="library-info">'+badge+'<h3>'+esc(book.title)+'</h3><p>'+esc(book.authors)+'</p><small>'+esc(book.publisher)+' · '+esc(book.year)+'</small><div class="book-meta-row"><span>ISBN: '+esc(book.isbn||"не указан")+'</span></div><div class="book-status">'+esc(book.fpu)+'</div><div class="book-meta-row"><strong>'+esc(curriculum.label)+'</strong>'+(curriculum.count?' · '+curriculum.count+' тем в карте':'')+'</div>'+coverNote+'<a class="text-link" href="'+esc(book.source)+'" target="_blank" rel="noopener noreferrer">Карточка источника ↗</a>'+action+'</div></article>';
  }
  function gradeGrid() {
    let html='<div class="grade-grid">'; 
    [6,7,8,9].forEach(function(g){
      const available=g===6;
      html+='<button class="grade-card '+(available?'grade-card-ready':'grade-card-soon')+'" data-grade="'+(available?g:'')+'" '+(available?'':'disabled')+'>'+
        '<span class="grade-arrow">'+(available?'↗':'◷')+'</span>'+
        '<div class="grade-number">'+g+'</div><div class="grade-label">класс</div>'+
        '<span class="grade-status">'+(available?'Каталог доступен':'Готовится')+'</span></button>';
    });
    return html+'</div>';
  }
  function journeyNav() {
    return "";
  }

  function bookChoiceCard(subject,book) {
    const bookId=book.id||"main";
    const supported=!(subject.id==="english"&&bookId==="english-advanced");
    const selected=Object.prototype.hasOwnProperty.call(state.selectedBooks,subject.id)&&state.selectedBooks[subject.id]===bookId;
    const curriculum=curriculumStatus(book);
    return '<article class="learning-book-card '+(selected?'is-selected':'')+'">'+
      bookCover(book,true)+
      '<div class="learning-book-copy"><div class="learning-book-topline"><span class="eyebrow">'+esc(subject.name.toUpperCase())+'</span>'+
      (selected&&supported?'<span class="learning-selected-mark">Выбран</span>':'')+'</div>'+
      '<h2>'+esc(book.title)+'</h2>'+
      '<p class="learning-book-authors">'+esc(book.authors||"Авторский коллектив не указан")+'</p>'+
      '<div class="learning-book-publisher">'+esc(book.publisher||"Издательство не указано")+' · '+esc(book.year||"")+'</div>'+
      '<div class="book-status">'+esc(curriculum.label)+'</div>'+
      '<p class="learning-book-note">'+esc(book.note||"")+'</p>'+
      (supported?'<button class="btn '+(selected?'outline':'')+'" data-book-choice="'+esc(subject.id)+'::'+esc(bookId)+'">'+(selected?'Продолжить с этим учебником':'Выбрать этот учебник')+' →</button>':'<button class="btn outline" disabled>Курс готовится</button>')+
      '<a class="text-link" href="'+esc(book.source||"#")+'" target="_blank" rel="noopener noreferrer">Карточка издателя ↗</a></div></article>';
  }
  function booksPage() {
    const s=currentSubject();
    if(!s)return coursesPage();
    const available=booksFor(s);
    return '<button class="back-link" data-page="courses">← Предметы</button>'+
      header("Учебники",s.name+" · выбери учебник, по которому занимаешься.",available.length+" "+(available.length===1?"вариант":"варианта"))+
      '<div class="learning-book-list">'+available.map(function(book){return bookChoiceCard(s,book);}).join("")+'</div>';
  }

  function statsMarkup() {
    return '<div class="stats-row">'+
      '<div class="stat-card"><div class="stat-icon">◎</div><div><div class="stat-value">'+state.progress.completedTopics+'</div><div class="stat-label">тем сдано по тесту</div></div></div>'+
      '<div class="stat-card"><div class="stat-icon">◷</div><div><div class="stat-value">'+state.progress.minutes+'</div><div class="stat-label">минут обучения</div></div></div></div>';
  }
  function subjectCard(subject) {
    const total=subject.units.reduce(function(n,u){return n+u.topics.length;},0);
    const done=subject.units.reduce(function(n,u,ui){return n+u.topics.reduce(function(m,t,ti){return m+(topicIsDone(subject.id,ui,ti)?1:0);},0);},0);
    return '<button class="subject-card subject-card-rich" data-subject="'+esc(subject.id)+'">'+
      '<span class="subject-icon subject-icon-'+esc(subject.color)+'">'+esc(subject.icon)+'</span>'+
      '<span class="subject-meta"><strong>'+esc(subject.name)+'</strong><small>'+total+' тем · '+done+' тестов сдано</small></span><span class="subject-arrow">›</span></button>';
  }
  function header(title, subtitle, badge) {
    return '<div class="page-heading"><div><div class="eyebrow">'+state.grade+' КЛАСС · ЗНАРИУМ</div><h1>'+esc(title)+'</h1><p class="subtitle">'+esc(subtitle)+'</p></div>'+(badge?'<span class="pill">'+esc(badge)+'</span>':'')+'</div>';
  }
  function homePage() {
    return '<section class="page-heading home-page-heading"><div><div class="eyebrow">ЗНАРИУМ · 6 КЛАСС</div><h1>Обучение</h1><p class="subtitle">Выбери класс, чтобы перейти к предметам и учебным материалам.</p></div></section>'+
      '<section class="home-grade-section"><div class="section-head"><h2>Классы</h2></div>'+gradeGrid()+'</section>';
  }

  function coursesPage() {
    return '<button class="back-link" data-page="home">← Классы</button>'+
      header("Предметы","Выбери предмет для продолжения обучения.",DATA.subjects.length+" предметов")+
      '<div class="subject-grid">'+DATA.subjects.map(subjectCard).join("")+'</div>';
  }

  function libraryPage() {
    const extrasList=(DATA.additionalBooks||[]).filter(function(book){return !String(book.category||"").includes("региональный учебник");});
    const regionalList=(DATA.additionalBooks||[]).filter(function(book){return String(book.category||"").includes("региональный учебник");});
    let cards=DATA.subjects.map(function(subject){
      return booksFor(subject).map(function(book){return libraryCard(subject.name,book,subject.id);}).join("");
    }).join("");
    let extras=extrasList.map(function(book){return libraryCard(book.category+" · "+book.subject,book,null);}).join("");
    let regional=regionalList.map(function(book){return libraryCard(book.category+" · "+book.subject,book,null);}).join("");
    const total=DATA.subjects.reduce(function(n,subject){return n+booksFor(subject).length;},0)+(DATA.additionalBooks||[]).length;
    return header("Библиотека учебников","Основные учебные линии, дополнительные предметы и региональные учебники. Учитывай программу своей школы.",total+" карточек")+
      '<div class="library-grid">'+cards+'</div>'+
      '<section class="section"><div class="section-head"><div><h2>Дополнительные и альтернативные учебники</h2><p>Второй иностранный язык, родной язык и литература, углублённые линии и предметы будущего учебного плана.</p></div><span class="pill">'+extrasList.length+' позиции</span></div><div class="library-grid">'+extras+'</div></section>'+
      '<section class="section"><div class="section-head"><div><h2>История нашего края</h2><p>Региональные учебники выбираются по субъекту Российской Федерации, в котором учится школьник.</p></div><span class="pill">'+regionalList.length+' региональных карточек</span></div><div class="library-grid">'+regional+'</div></section>'+
      '<section class="section notice"><strong>Важно:</strong> федеральный перечень включает региональные истории, родные и государственные языки республик, родную литературу и другие позиции. Их нельзя автоматически назначить всем ученикам России: нужно учитывать регион и учебный план конкретной школы. Для карточек без подтверждённого изображения создан индивидуальный макет «Знариума»; он явно помечен и не выдаётся за оригинальную обложку издателя.</section>';
  }
    function subjectPage() {
    const s=currentSubject(); if(!s)return coursesPage();
    const b=activeBook(s);
    const units=s.units.map(function(u,ui){
      const count=u.topics.length;
      const done=u.topics.reduce(function(n,t,ti){return n+(topicIsDone(s.id,ui,ti)?1:0);},0);
      const percent=Math.round(done/Math.max(1,count)*100);
      return '<button type="button" class="unit-card" data-unit="'+ui+'">'+
        '<span class="unit-number">'+String(ui+1).padStart(2,"0")+'</span>'+
        '<span class="unit-text"><strong>'+esc(u.title)+'</strong><small>'+count+' уроков · '+done+' пройдено</small><span class="mini-progress"><i style="width:'+percent+'%"></i></span></span>'+
        '<span class="subject-arrow">›</span></button>';
    }).join("");
    return '<button class="back-link" data-page="courses">← Предметы</button>'+
      header("Разделы",s.name+" · "+b.title,s.units.length+" разделов")+
      '<div class="unit-list">'+units+'</div>';
  }

  function unitPage() {
    const s=currentSubject(),u=currentUnit(); if(!s||!u)return coursesPage();
    const rows=u.topics.map(function(t,ti){
      const done=topicIsDone(s.id,state.unitIndex,ti);
      const topicArticles=getTheoryArticles(s,state.unitIndex,ti,t);
      const materials=topicArticles.length;
      const practiceCount=lessonPracticeTaskCount(t,s,state.unitIndex,ti,topicArticles);
      return '<button type="button" class="topic-card" data-topic="'+ti+'">'+
        '<span class="topic-status '+(done?'done':'')+'">'+(done?'✓':String(ti+1).padStart(2,"0"))+'</span>'+
        '<span class="topic-card-body"><strong>'+esc(t.title)+'</strong><small>'+materials+' материалов · '+practiceCount+' заданий</small></span>'+
        '<span class="subject-arrow">›</span></button>';
    }).join("");
    const allQuestions=u.topics.reduce(function(n,t){return n+getVerifiedTopicQuestions(t,s).length;},0);
    return '<button class="back-link" data-page="subject">← Разделы</button>'+
      header(u.title,s.name+" · "+u.topics.length+" уроков",null)+
      '<div class="topic-list-large">'+rows+'</div>'+
      '<section class="unit-test-compact"><div><h2>Проверочная работа</h2><p>'+(allQuestions?allQuestions+' вопросов · проходной результат 60%':'Пока нет вопросов, подтверждённых упражнениями выбранного учебника.')+'</p></div><button class="btn test-start" data-unit-test="1" '+(allQuestions?'':'disabled')+'>Начать тест →</button></section>';
  }

  function practiceAssignmentFor(subject,topic) {
    const title=topic.title;
    const plans={
      russian:{
        title:"Работа с языковым материалом",
        prompt:"Возьми небольшой абзац из учебного, художественного или собственного текста и выполни исследование по теме «"+title+"».",
        steps:["Найди в тексте не менее трёх примеров языкового явления, связанного с темой.","Подпиши каждый пример и объясни, по какому признаку ты его определил.","Составь два собственных примера и проверь их по правилу."],
        checks:["Примеры действительно относятся к теме, а не просто похожи по звучанию.","К каждому примеру дано объяснение, а не только название.","В собственных примерах соблюдены орфографические и грамматические нормы."]
      },
      math:{
        title:"Самостоятельное решение",
        prompt:"Составь небольшую задачу, в которой необходимо применить тему «"+title+"». Подбери числа или условия так, чтобы задача имела однозначное решение.",
        steps:["Запиши условие и укажи, что требуется найти или доказать.","Реши задачу по шагам, объясняя выбор каждого действия или правила.","Проверь результат обратным действием, подстановкой или оценкой разумности ответа."],
        checks:["Все данные задачи используются и не противоречат друг другу.","Каждый шаг решения записан и обоснован.","Проверка подтверждает результат; единицы измерения указаны, если они нужны."]
      },
      literature:{
        title:"Анализ художественного текста",
        prompt:"Выбери произведение или эпизод из программы и проанализируй его через понятия темы «"+title+"». Не пересказывай весь сюжет: опирайся на детали текста.",
        steps:["Сформулируй, какой вопрос или проблему помогает раскрыть эпизод.","Найди две конкретные детали: поступок героя, описание, реплику или композиционный элемент.","Объясни, как эти детали подтверждают твою мысль, и сделай короткий вывод."],
        checks:["Мысль сформулирована ясно и не подменена пересказом.","Каждое наблюдение подтверждено деталью произведения.","Вывод связан с темой и подтверждён текстом."]
      },
      english:{
        title:"Английская речь на практике",
        prompt:"Подготовь короткий текст или диалог на английском по теме «"+title+"». Используй лексику и грамматические модели из урока, а не отдельные несвязанные предложения.",
        steps:["Напиши 6–8 предложений или диалог из 6 реплик по ситуации темы.","Используй не менее пяти тематических слов и две изученные грамматические конструкции.","Подчеркни целевые формы, проверь порядок слов, артикли, предлоги и окончания глаголов."],
        checks:["Все предложения соответствуют заданной ситуации и связаны по смыслу.","Тематическая лексика употреблена правильно, а не просто вставлена списком.","Времена и грамматические формы выбраны по смыслу; вопросительный порядок слов соблюдён."]
      },
      "history-russia":{
        title:"Историческое исследование",
        prompt:"Подготовь мини-разбор темы «"+title+"» как исторического процесса, а не как набора дат.",
        steps:["Составь хронологическую таблицу из трёх–пяти ключевых событий: дата, событие, участники.","Для одного события назови предпосылку или причину, а затем ближайшее последствие.","Сформулируй вывод: что изменилось и что осталось прежним."],
        checks:["События расположены в правильной последовательности.","Причины не перепутаны с последствиями.","Вывод опирается на приведённые факты и не содержит выдуманных дат."]
      },
      "world-history":{
        title:"Историческое исследование",
        prompt:"Подготовь мини-разбор темы «"+title+"», связав события с жизнью людей и устройством общества.",
        steps:["Выбери три ключевых факта или события и расположи их по времени.","Укажи, какие группы людей или институты участвовали в событиях.","Объясни одну причинно-следственную связь и сравни положение до и после."],
        checks:["Факты относятся к рассматриваемому периоду и региону.","Участники и их интересы названы корректно.","Сравнение показывает конкретные изменения, а не только оценку."]
      },
      geography:{
        title:"Практика с картой и атласом",
        prompt:"Используй физическую или тематическую карту и выполни мини-исследование по теме «"+title+"».",
        steps:["Найди на карте три объекта или территории, связанные с темой; назови их географическое положение.","Опиши расположение через стороны горизонта, соседние объекты или координаты, если они нужны.","Сделай вывод о связи расположения с природными условиями, населением или хозяйством."],
        checks:["Объекты найдены на подходящей карте, названия записаны правильно.","Описание положения можно проверить по карте.","Вывод объясняет связь, а не просто повторяет название объекта."]
      },
      biology:{
        title:"Биологическая схема и объяснение",
        prompt:"Сделай учебную схему по теме «"+title+"», чтобы по ней можно было объяснить строение или процесс другому ученику.",
        steps:["Изобрази основные части или этапы и подпиши их.","Соедини элементы стрелками там, где есть последовательность или взаимосвязь.","Напиши 4–6 предложений: какую функцию выполняют части и как они связаны."],
        checks:["Все ключевые элементы подписаны понятными словами.","Стрелки показывают верное направление или последовательность.","Объяснена функция или значение каждого основного элемента."]
      },
      art:{
        title:"Творческая художественная работа",
        prompt:"Создай небольшой эскиз, композицию или визуальное исследование по теме «"+title+"». Важно не только нарисовать, но и объяснить художественное решение.",
        steps:["Определи главную идею и выбери формат работы.","Наметь композиционный центр, распределение форм и цветовое или тональное решение.","Подпиши, какие средства выразительности использованы и почему они подходят теме."],
        checks:["Главная идея считывается по изображению.","Композиция не случайна: элементы подчинены замыслу.","Ты можешь объяснить роль цвета, линии, формы, ритма или пропорций."]
      },
      music:{
        title:"Слушательская практика",
        prompt:"Послушай музыкальное произведение, подходящее к теме «"+title+"», и подготовь короткий разбор услышанного.",
        steps:["Определи характер произведения и опиши настроение без слов «просто красиво» или «грустно».","Отметь темп, ритм, динамику, тембр или состав исполнителей.","Найди конкретный момент, который подтверждает твоё описание, и объясни его роль."],
        checks:["Названо не менее трёх музыкальных средств выразительности.","Описание опирается на реально услышанные особенности.","Вывод объясняет, как музыка создаёт образ или настроение."]
      },
      technology:{
        title:"Мини-проект",
        prompt:"Разработай простой проект, связанный с темой «"+title+"». На этом этапе важны идея, план и безопасность выполнения.",
        steps:["Нарисуй эскиз или схему будущего изделия/решения и подпиши основные элементы.","Перечисли материалы или инструменты и составь план из пяти последовательных шагов.","Укажи два возможных риска и правила безопасной работы."],
        checks:["Эскиз понятен и соответствует задаче.","План можно выполнить по порядку; материалы подходят проекту.","Правила безопасности относятся к выбранным инструментам и действиям."]
      },
      "pe":{
        title:"Практика двигательного навыка",
        prompt:"Отработай безопасный двигательный навык, связанный с темой «"+title+"». Выбирай умеренную нагрузку и не выполняй упражнения через боль.",
        steps:["Сначала подготовься: проверь свободное пространство, одежду и обувь, выполни спокойную разминку.","Отработай технику движения в медленном темпе, сосредоточившись на положении корпуса и точности.","Запиши три наблюдения: что получилось, что нужно исправить и какое правило безопасности важно соблюдать."],
        checks:["Перед основной частью выполнена разминка.","Техника описана конкретно, без спешки и опасных усложнений.","Указано правило безопасности; упражнение прекращается при боли или плохом самочувствии."]
      }
    };
    const supplementaryPlans={
      "german-primary": {
        title:"Коммуникативная задача на немецком",
        prompt:"Подготовь связный диалог или сообщение на немецком по теме «"+title+"». Используй лексику урока и проверь положение глагола, артикли и формы существительных.",
        steps:["Определи адресата и ситуацию общения.","Составь 8–10 связанных реплик или короткое сообщение.","Проверь порядок слов, формы глаголов и согласование артиклей."],
        checks:["Использованы слова из конкретной темы.","Порядок слов и грамматические формы проверены.","Высказывание подходит выбранной ситуации."]
      },
      "german-second": {
        title:"Первая самостоятельная ситуация на немецком",
        prompt:"Составь короткий диалог на немецком по теме «"+title+"». Используй простые полные фразы, вопрос и ответ; добавь перевод, чтобы можно было проверить смысл.",
        steps:["Выбери повседневную ситуацию.","Напиши 6–8 коротких реплик.","Проверь формы sein/haben или глагола из урока и порядок слов."],
        checks:["Фразы соответствуют теме урока.","Вопросы и ответы построены понятно.","Перевод совпадает со смыслом."]
      },
      "french-primary": {
        title:"Коммуникативная задача на французском",
        prompt:"Подготовь короткий текст или диалог на французском по теме «"+title+"». Используй лексику урока и проверь артикли, род и число существительных, а также согласование.",
        steps:["Определи адресата и цель высказывания.","Составь 8–10 реплик или связный текст.","Проверь артикли, формы глаголов и согласование."]
        ,checks:["Использована тематическая лексика.","Род, число и артикли согласованы.","Текст соответствует ситуации общения."]
      },
      "french-second": {
        title:"Знакомство и общение на французском",
        prompt:"Составь простой диалог на французском по теме «"+title+"». Используй короткие фразы, уместное обращение и конструкции из урока; добавь перевод.",
        steps:["Выбери понятную бытовую ситуацию.","Напиши 6–8 реплик с вопросом и ответом.","Проверь être/avoir, артикли и порядок слов там, где они нужны."],
        checks:["Фразы опираются на лексику урока.","Грамматические формы соответствуют смыслу.","Перевод передаёт содержание диалога."]
      },
      "english-second": {
        title:"Everyday English task",
        prompt:"Prepare a short dialogue or message in English about “"+title+"”. Use words from the lesson and the grammar patterns practised in class.",
        steps:["Choose a real-life situation and the speakers.","Write 6–8 connected lines.","Check word order, verb forms and the lesson vocabulary."],
        checks:["The task uses vocabulary from the topic.","Questions and statements have correct word order.","The message fits the chosen situation."]
      },
      "english-advanced": {
        title:"Extended English communication",
        prompt:"Prepare a 100–120 word response or dialogue in English on “"+title+"”. Develop one clear idea, support it with details and use the target structures and linking expressions from the unit.",
        steps:["Choose an audience and a clear communicative purpose.","Write a coherent response with developed details.","Review grammar, collocations, linking devices and register."],
        checks:["The response develops a relevant idea rather than listing facts.","Target grammar and collocations are used accurately.","The structure and register fit the audience."]
      },
      "chinese-second": {
        title:"Коммуникация на китайском языке",
        prompt:"Подготовь короткий диалог на китайском по теме «"+title+"». Используй изученные иероглифы и конструкции, а для каждой реплики добавь пиньинь и перевод.",
        steps:["Определи участников и цель диалога.","Составь 6–8 коротких реплик с вопросом и ответом.","Проверь иероглифы, тоны в пиньине и порядок слов."],
        checks:["Использованы иероглифы из темы.","Пиньинь и тоны записаны корректно по материалу урока.","Перевод передаёт смысл реплик."]
      }
    };
    Object.keys(supplementaryPlans).forEach(function(id){plans[id]=supplementaryPlans[id];});
    plans["russian-native"]=plans.russian;
    plans["native-literature"]=plans.literature;
    const fallback=plans[subject.id]||{
      title:"Практическое задание",
      prompt:"Примени знания из темы «"+title+"» в небольшой самостоятельной работе.",
      steps:["Выдели главное понятие или правило темы.","Приведи собственный пример и объясни его.","Сделай вывод и проверь, что он опирается на изученный материал."],
      checks:["Понятия употреблены правильно.","Пример относится к теме и объяснён.","Вывод подтверждается рассуждением."]
    };
    const key=subject.id+":"+state.unitIndex+":"+state.topicIndex;
    const topicArticles=((window.ZNARIUM_DEEP_THEORY||{})[key]||[]).concat((window.ZNARIUM_THEORY_LIBRARY||{})[key]||[]);
    const theoryArticle=topicArticles.find(function(article){return Array.isArray(article.sections)&&article.sections.length>=2;});
    if(theoryArticle){
      const names=theoryArticle.sections.slice(0,3).map(function(section){return String(section.title||"").trim();}).filter(Boolean);
      const paragraphs=theoryArticle.sections.slice(0,2).map(function(section){
        const source=Array.isArray(section.paragraphs)?section.paragraphs:[];
        return source.join(" ");
      }).filter(Boolean);
      const evidence=paragraphs.join(" ").replace(/\s+/g," ").trim();
      const evidenceShort=evidence.length>230?evidence.slice(0,227).trimEnd()+"…":evidence;
      fallback.prompt+=" В этой работе обязательно используй материалы подразделов: "+names.map(function(name){return "«"+name+"»";}).join(", ")+". Разбери их связь и покажи результат на новом примере, не повторяя готовый пример из теории.";
      if(evidenceShort)fallback.steps.push("Сверь вывод с конкретной мыслью из статьи: «"+evidenceShort+"».");
      fallback.checks.push("В работе использованы конкретные подразделы и показана связь между ними.");
    }else{
      fallback.prompt+=" Не повторяй готовый пример из теории: придумай новую ситуацию именно для этой темы и объясни, чем она отличается.";
    }
    return fallback;
  }
  function renderPracticeArticle(article) {
    const sections=(article.sections||[]).map(function(section){
      const paragraphs=(section.paragraphs||[]).filter(Boolean).map(function(p){return "<p>"+esc(p)+"</p>";}).join("");
      const bullets=Array.isArray(section.bullets)&&section.bullets.length
        ?"<ul>"+section.bullets.map(function(item){return "<li>"+esc(item)+"</li>";}).join("")+"</ul>":"";
      const callout=section.callout?"<div class=\"practice-note\"><strong>Важно</strong><p>"+esc(section.callout)+"</p></div>":"";
      return "<section><h4>"+esc(section.title||article.title)+"</h4>"+paragraphs+bullets+callout+"</section>";
    }).join("");
    return "<article class=\"practice-resource\"><div class=\"eyebrow\">"+(article.kind==="review"?"ЗАКРЕПЛЕНИЕ":"ПРАКТИЧЕСКИЙ РАЗБОР")+"</div><h3>"+esc(article.title)+"</h3>"+(article.summary?"<p class=\"practice-resource-summary\">"+esc(article.summary)+"</p>":"")+sections+(article.takeaway?"<div class=\"practice-note\"><strong>Главное</strong><p>"+esc(article.takeaway)+"</p></div>":"")+"</article>";
  }
  function practiceChecksKey() {
    return "znarium_practice_checks_v3:" + state.subjectId + ":" + state.unitIndex + ":" + state.topicIndex;
  }
  function loadPracticeChecks() {
    try {
      const value=JSON.parse(localStorage.getItem(practiceChecksKey())||"{}");
      return value&&typeof value==="object"&&!Array.isArray(value)?value:{};
    } catch(e) { return {}; }
  }
  function savePracticeChecks(value) {
    try { localStorage.setItem(practiceChecksKey(),JSON.stringify(value)); } catch(e) {}
  }
  function setPracticeCheck(index,selected,checked) {
    const saved=loadPracticeChecks();
    saved[String(index)]={selected:Number(selected),checked:Boolean(checked)};
    savePracticeChecks(saved);
  }
  function practiceTextAnswerKey() {
    return "znarium_practice_answers:" + state.subjectId + ":" + state.unitIndex + ":" + state.topicIndex;
  }
  function loadPracticeTextAnswers() {
    try { return JSON.parse(localStorage.getItem(practiceTextAnswerKey()) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function buildLessonPracticeTasks(subject,topic,articles) {
    const questions=Array.isArray(topic.questions)?topic.questions:[];
    const clean=function(value){return String(value==null?"":value).replace(/\s+/g," ").trim();};
    const short=function(value,max){
      const text=clean(value);
      return text.length>max?text.slice(0,max-1).trimEnd()+"…":text;
    };
    const contexts=[];
    const passages=[];
    const seen=new Set();
    const addContext=function(value){
      if(value&&typeof value==="object")value=value.text||value.title||"";
      const text=short(value,340);
      if(text.length<18)return;
      const key=text.toLocaleLowerCase("ru");
      if(seen.has(key))return;
      seen.add(key);
      contexts.push(text);
    };
    const addPassage=function(value,articleTitle,sectionTitle){
      const text=short(value,300);
      if(text.length<35)return;
      const key=text.toLocaleLowerCase("ru");
      if(!passages.some(function(item){return item.key===key;}))
        passages.push({key:key,text:text,articleTitle:articleTitle||topic.title,sectionTitle:sectionTitle||topic.title});
      addContext(text);
    };
    addContext(topic.example);
    const rawTheory=Array.isArray(topic.theory)?topic.theory:[topic.theory];
    rawTheory.forEach(addContext);
    const keyTerms=[];
    (articles||[]).forEach(function(article){
      addContext(article.example);
      addContext(article.summary);
      addContext(article.takeaway);
      (Array.isArray(article.keyTerms)?article.keyTerms:[]).forEach(function(term){
        const value=clean(term);
        if(value.length>=3&&value.length<=70&&!keyTerms.some(function(x){return x.toLocaleLowerCase("ru")===value.toLocaleLowerCase("ru");}))
          keyTerms.push(value);
      });
      (article.sections||[]).forEach(function(section){
        const values=[];
        if(Array.isArray(section.paragraphs))values.push.apply(values,section.paragraphs);
        else if(typeof section.paragraphs==="string")values.push(section.paragraphs);
        if(Array.isArray(section.text))values.push.apply(values,section.text);
        else if(typeof section.text==="string")values.push(section.text);
        if(Array.isArray(section.bullets))values.push.apply(values,section.bullets);
        values.forEach(function(value){addPassage(value,article.title,section.title);});
      });
    });
    if(!contexts.length)contexts.push("Тема урока «"+clean(topic.title)+"». Используй определение и правила из изученного материала.");
    const introductions={
      math:"В условии математической задачи",
      russian:"При разборе языкового примера",
      literature:"При анализе литературного эпизода",
      english:"В учебном диалоге или предложении",
      "history-russia":"При изучении исторической ситуации",
      "world-history":"При анализе событий Средневековья",
      geography:"При работе с географическими данными",
      biology:"При изучении живого организма или процесса",
      art:"При анализе художественной работы",
      music:"При разборе музыкального произведения",
      technology:"При решении технологической задачи",
      pe:"В учебной ситуации на занятии физкультурой"
    };
    const intro=introductions[subject&&subject.id]||"В учебной ситуации по теме урока";
    const source="Материал урока «"+clean(topic.title)+"»: задания основаны на теории, примерах и ключевых понятиях Знариума; формулировки адаптированы для письменной автопроверки.";
    const tasks=[];
    const add=function(task){
      if(!task||!clean(task.prompt)||!Array.isArray(task.expectedAnswers)||!task.expectedAnswers.length)return;
      task.source=task.source||source;
      tasks.push(task);
    };
    const escapeRegExp=function(value){
      const special="\\^$.*+?()[]{}|";
      return String(value).split("").map(function(ch){return special.indexOf(ch)>=0?"\\"+ch:ch;}).join("");
    };
    const hideAnswer=function(text,answer){
      let result=String(text||"");
      const value=clean(answer);
      if(value.length<2)return result;
      const parts=value.match(/[A-Za-zА-Яа-яЁё0-9]+/g)||[value];
      parts.sort(function(a,b){return b.length-a.length;}).forEach(function(part){
        if(part.length<2)return;
        const stem=part.length>=6?part.slice(0,6):(part.length>=4?part.slice(0,4):part);
        try{
          const re=new RegExp("(^|[^A-Za-zА-Яа-яЁё0-9])("+escapeRegExp(stem)+"[A-Za-zА-Яа-яЁё]*)(?=$|[^A-Za-zА-Яа-яЁё0-9])","giu");
          result=result.replace(re,function(_,before){return before+"_____";});
        }catch(e){}
      });
      return result;
    };
    const contextsForQuestion=function(q,answer){
      const candidates=[q.why,topic.example].concat(contexts);
      const result=[];
      const qSeen=new Set();
      candidates.forEach(function(value){
        const hidden=short(hideAnswer(value,answer),300);
        if(hidden.length<22)return;
        const key=hidden.toLocaleLowerCase("ru");
        if(qSeen.has(key))return;
        qSeen.add(key);
        result.push(hidden);
      });
      return result.length?result:["В учебной ситуации по теме «"+clean(topic.title)+"» нужно применить изученное правило."];
    };
    questions.slice(0,2).forEach(function(q,qi){
      const options=Array.isArray(q.options)?q.options:[];
      const answer=Number.isInteger(q.answer)?options[q.answer]:"";
      if(!answer)return;
      const context=contextsForQuestion(q,answer)[0];
      const question=clean(q.q);
      const explanation=clean(q.why)||"Ответ следует из правила, разобранного в этом уроке.";
      add({
        prompt:intro+" «"+context+"». Примени правило темы «"+clean(topic.title)+"» и выполни задание: "+question+" Запиши точный ответ.",
        expectedAnswers:[answer],displayAnswer:answer,explanation:explanation
      });
      options.forEach(function(option,oi){
        const correct=oi===q.answer;
        add({
          prompt:"Проверь вариант в этой же учебной ситуации: «"+context+"». На вопрос «"+question+"» предложен ответ «"+clean(option)+"». Он верный? Введи «да» или «нет».",
          expectedAnswers:correct?["да","верно","правильно"]:["нет","неверно","неправильно"],
          displayAnswer:correct?"Да":"Нет",
          explanation:correct
            ?"Вариант подходит: "+explanation
            :"Этот вариант не подходит. Правильный ответ: "+answer+". "+explanation
        });
      });
      const wrong=options.find(function(option,index){return index!==q.answer;});
      if(wrong){
        add({
          prompt:"Проверь запись одноклассника по ситуации «"+context+"»: он ответил «"+clean(wrong)+"». Исправь ответ на вопрос: "+question,
          expectedAnswers:[answer],displayAnswer:answer,
          explanation:"Нужно заменить ошибочный вариант на «"+answer+"». "+explanation
        });
      }
    });
    let definitionTasks=0;
    const usedTerms=new Set();
    const genericDefinition=/что именно изучается в теме|раздел называется|тема посвящена|что именно раскрывается/iu;
    passages.forEach(function(passage){
      if(definitionTasks>=5)return;
      if(genericDefinition.test(passage.text))return;
      for(let i=0;i<keyTerms.length;i++){
        const term=keyTerms[i];
        const key=term.toLocaleLowerCase("ru");
        if(usedTerms.has(key))continue;
        const re=new RegExp("(^|[^A-Za-zА-Яа-яЁё0-9])("+escapeRegExp(term)+")(?=$|[^A-Za-zА-Яа-яЁё0-9])","iu");
        if(!re.test(passage.text))continue;
        const excerpt=passage.text.replace(re,function(_,before){return before+"_____";});
        if(excerpt===passage.text||excerpt.length<35)continue;
        if(!/(—|–|\\bэто\\b|\\bназывают\\b|\\bобозначает\\b|\\bявляется\\b|\\bотносится\\b|\\bслужит\\b)/iu.test(passage.text))continue;
        add({
          prompt:"В теории по теме «"+clean(topic.title)+"» дан фрагмент с определением: «"+excerpt+"». Восстанови пропущенное понятие.",
          expectedAnswers:[term],displayAnswer:term,
          explanation:"В этом фрагменте раскрывается понятие «"+term+"». Сверь его смысл с материалом урока."
        });
        usedTerms.add(key);
        definitionTasks++;
        break;
      }
    });
    if(definitionTasks<5){
      const genericHeading=/^(главное понятие|основная идея урока|как это устроено|разбор примера|разбор на конкретном примере|пример|итог|самопроверка|вопросы для самопроверки|практика|план разбора|практическая проверка|частые ошибки|главный смысл темы|контроль разбора)$/iu;
      const usedSectionTitles=new Set();
      passages.forEach(function(passage){
        if(definitionTasks>=5)return;
        const heading=clean(passage.sectionTitle);
        if(heading.length<5||heading.length>70||genericHeading.test(heading)||/^как\s|^почему\s|^что такое\s/iu.test(heading))return;
        if(genericDefinition.test(passage.text))return;
        const titleKey=heading.toLocaleLowerCase("ru");
        if(usedSectionTitles.has(titleKey))return;
        const excerpt=short(hideAnswer(passage.text,heading),220);
        if(!excerpt.includes("_____")||excerpt.length<35)return;
        usedSectionTitles.add(titleKey);
        add({
          prompt:"Прочитай фрагмент из теории: «"+excerpt+"». Восстанови название понятия или раздела, которое прямо раскрывается в этом фрагменте.",
          expectedAnswers:[heading],displayAnswer:heading,
          explanation:"Этот фрагмент раскрывает раздел «"+heading+"». Сверь ответ с материалом урока."
        });
        definitionTasks++;
      });
    }
    let round=0;
    while(tasks.length<15&&questions.length){
      const qi=round%Math.min(questions.length,2);
      const q=questions[qi],options=Array.isArray(q.options)?q.options:[];
      const answer=options[q.answer];
      if(!answer)break;
      const candidates=contextsForQuestion(q,answer);
      const context=candidates[round%candidates.length];
      const variants=[
        "В карточке самостоятельной работы дан фрагмент: «"+context+"». Восстанови ответ к заданию «"+clean(q.q)+"».",
        "Проверь итог разбора по фрагменту «"+context+"». Какой точный ответ нужно записать к вопросу «"+clean(q.q)+"»?",
        "Используй правило из фрагмента «"+context+"» и запиши ответ без списка вариантов к заданию «"+clean(q.q)+"»."
      ];
      add({
        prompt:variants[round%variants.length],
        expectedAnswers:[answer],displayAnswer:answer,
        explanation:clean(q.why)||"Ответ основан на изученном правиле."
      });
      round++;
      if(round>8)break;
    }
    return tasks.slice(0,20);
  }
  function hasVerifiedTextbookSource(item,subject) {
    if(!item||!subject||!item.source)return false;
    const source=String(item.source);
    const book=activeBook(subject);
    const bookIsbns=(String(book&&book.isbn||"").match(/97[89][0-9X-]{10,}/gi)||[]).map(function(value){return value.replace(/[^0-9X]/gi,"");});
    const citedIsbn=(source.match(/ISBN\s*([0-9X-]{10,})/i)||[])[1];
    const normalizedCited=String(citedIsbn||"").replace(/[^0-9X]/gi,"");
    return Boolean(normalizedCited&&bookIsbns.indexOf(normalizedCited)>=0&&/§\s*\d+/i.test(source)&&/упр\.\s*[\d.,–—-]+/i.test(source));
  }
  function getVerifiedTopicQuestions(topic,subject) {
    return (Array.isArray(topic&&topic.questions)?topic.questions:[]).filter(function(question){
      return hasVerifiedTextbookSource(question,subject);
    });
  }
  function getLessonPracticeTasks(subject,topic,unitIndex,topicIndex,articles) {
    if(!topic||!subject)return [];
    const key=subject.id+":"+(Number.isInteger(unitIndex)?unitIndex:state.unitIndex)+":"+(Number.isInteger(topicIndex)?topicIndex:state.topicIndex);
    const bank=window.ZNARIUM_PRACTICE_BANK||{};
    if(!Array.isArray(bank[key]))return [];
    return bank[key].filter(function(task){return hasVerifiedTextbookSource(task,subject);});
  }
  function lessonPracticeTaskCount(topic,subject,unitIndex,topicIndex,articles) {
    return getLessonPracticeTasks(subject,topic,unitIndex,topicIndex,articles).length;
  }
  function writtenPracticeTasksFor(subject, topic) {
    const title=String(topic.title||"тема урока"), example=String(topic.example||"собственный пример по правилу урока");
    const questions=Array.isArray(topic.questions)?topic.questions:[];
    let wrong="неверный вариант", related="проверочный вопрос по теме";
    if(questions.length&&Array.isArray(questions[0].options)){
      related=questions[0].q||related;
      const wi=questions[0].options.findIndex(function(v,i){return i!==questions[0].answer;});
      if(wi>=0)wrong=questions[0].options[wi];
    }
    const lessonKey=subject.id+":"+state.unitIndex+":"+state.topicIndex;
    const deepArticles=(window.ZNARIUM_DEEP_THEORY||{})[lessonKey]||[];
    const authoredArticles=(window.ZNARIUM_THEORY_LIBRARY||{})[lessonKey]||[];
    const articlePool=deepArticles.concat(authoredArticles);
    const sectionParagraphs=function(section){
      const values=[];
      if(Array.isArray(section.paragraphs))values.push.apply(values,section.paragraphs);
      if(Array.isArray(section.text))values.push.apply(values,section.text);
      else if(typeof section.text==="string")values.push(section.text);
      if(Array.isArray(section.bullets))values.push.apply(values,section.bullets);
      return values.map(function(value){return String(value||"").trim();}).filter(Boolean);
    };
    const cleanText=function(value){
      return String(value||"").replace(/\s+/g," ").trim();
    };
    const subjectChecks={
      russian:["Разбор опирается на конкретную языковую форму и контекст.","Правило применено к примеру без орфографических и грамматических ошибок.","Собственный пример объяснён, а не просто приведён."],
      math:["Видны все этапы решения и причины выбора действий.","Использованы подходящие свойства и корректные вычисления.","Ответ проверен обратным действием, оценкой или подстановкой."],
      literature:["Вывод подтверждён конкретной деталью произведения.","Анализ не подменён пересказом.","Объяснено, как художественный приём влияет на смысл."],
      english:["Использованы нужные слова и грамматические конструкции.","Сообщение соответствует ситуации и понятно адресату.","Проверены порядок слов, формы глаголов и написание."],
      "history-russia":["Факты соответствуют периоду и территории.","Причины, события и последствия не смешаны.","Вывод подкреплён историческими сведениями."],
      "world-history":["Факты относятся к нужному региону и периоду.","Сравнение проведено по одинаковым признакам.","Показаны причинные связи и последствия."],
      geography:["Термины и географические названия употреблены точно.","Описание или схема показывает реальные связи.","Вывод опирается на карту, данные или природный процесс."],
      biology:["Биологические признаки и термины указаны правильно.","Показана связь строения, функции и условий среды.","Вывод основан на наблюдаемых признаках."],
      art:["Решение связано с художественной задачей.","Названы конкретные средства выразительности.","Объяснено влияние формы, цвета, линии или света."],
      music:["Описание опирается на слышимые признаки.","Музыкальные термины использованы по смыслу.","Объяснена роль выразительных средств."],
      technology:["Решение соответствует назначению изделия или процесса.","Учтены материалы, этапы и безопасность.","Качество проверяется по конкретным критериям."],
      pe:["Техника и правила описаны безопасно.","Учтены подготовка и постепенность нагрузки.","Предложено улучшение без риска и перегрузки."]
    };
    const checks=subjectChecks[subject.id]||subjectChecks.russian;
    const qualityTasks=(window.ZNARIUM_LESSON_QUALITY_TASKS||{})[lessonKey];
    if(Array.isArray(qualityTasks)&&qualityTasks.length>=12){
      return qualityTasks.slice(0,12).map(function(task){
        return {
          title:cleanText(task.title)||"Практическая работа по теме",
          prompt:cleanText(task.prompt)||("Выполни задание по теме «"+title+"»."),
          steps:Array.isArray(task.steps)?task.steps.slice():[],
          checks:Array.isArray(task.checks)&&task.checks.length?task.checks.slice():checks.slice()
        };
      });
    }
    let tailored=[];
    const storedTasks=articlePool.reduce(function(all,article){
      return all.concat(Array.isArray(article.practiceTasks)?article.practiceTasks:[]);
    },[]);
    if(storedTasks.length>=5){
      tailored=storedTasks.slice(0,12).map(function(task){
        return {
          title:cleanText(task.title)||"Практическое задание по теме",
          prompt:cleanText(task.prompt)||("Выполни исследование по теме «"+title+"», используя пример из урока: "+example),
          checks:Array.isArray(task.checks)&&task.checks.length?task.checks.slice():checks.slice()
        };
      });
    }else{
      let selectedArticle=articlePool.find(function(article){
        return Array.isArray(article.sections)&&article.sections.filter(function(section){return sectionParagraphs(section).length>0;}).length>=2;
      });
      const sections=selectedArticle&&Array.isArray(selectedArticle.sections)
        ?selectedArticle.sections.filter(function(section){return sectionParagraphs(section).length>0;})
        :[];
      const first=sections[0]||{title:"Основная идея урока",paragraphs:[topic.theory||""]};
      const second=sections[1]||{title:"Пример и применение",paragraphs:[example]};
      const third=sections[2]||first;
      const articleTitle=selectedArticle?cleanText(selectedArticle.title):title;
      const firstIdea=cleanText(sectionParagraphs(first).join(" "));
      const secondIdea=cleanText(sectionParagraphs(second).join(" "));
      const thirdIdea=cleanText(sectionParagraphs(third).join(" "));
      const short=function(value){return value.length>185?value.slice(0,182).trimEnd()+"…":value;};
      tailored=[
        {
          title:"Разбор: "+cleanText(first.title||articleTitle),
          prompt:"Прочитай материал «"+cleanText(first.title||articleTitle)+"» в теории урока «"+title+"». Перескажи его смысл своими словами, выдели ключевое понятие и объясни, почему оно важно. Опирайся на эту мысль из статьи: «"+short(firstIdea)+"». Заверши своим примером.",
          checks:checks.slice()
        },
        {
          title:"Сопоставь: "+cleanText(first.title||"первая идея")+" и "+cleanText(second.title||"второй аспект"),
          prompt:"Сравни две части урока: «"+cleanText(first.title||articleTitle)+"» и «"+cleanText(second.title||"Пример и применение")+"». Найди одну связь и одно отличие. Используй конкретную деталь из каждой части: «"+short(firstIdea)+"» и «"+short(secondIdea)+"».",
          checks:checks.slice()
        },
        {
          title:"Примени идею «"+cleanText(second.title||articleTitle)+"»",
          prompt:"Придумай новую ситуацию, которой нет в теории, но в которой пригодится материал раздела «"+cleanText(second.title||articleTitle)+"». Объясни решение по шагам и свяжи его с примером урока: «"+example+"».",
          checks:checks.slice()
        },
        {
          title:"Проверь спорное утверждение",
          prompt:"Составь одно правдоподобное, но ошибочное утверждение по разделу «"+cleanText(third.title||articleTitle)+"». Затем разберись с ним как редактор: найди неточность, исправь её и обоснуй исправление с помощью материала «"+short(thirdIdea)+"».",
          checks:checks.slice()
        },
        {
          title:"Исследование по теме «"+title+"»",
          prompt:"Предложи мини-исследование или практическую задачу по теме «"+title+"». Укажи вопрос, нужные данные или материалы, последовательность действий и ожидаемый результат. Используй в плане не менее двух идей из теории урока.",
          checks:checks.slice()
        }
      ];
    }
    const domain={
      russian:[
        ["Мини-редактор","Напиши четыре предложения с материалом урока. Подчеркни нужные языковые формы и объясни один важный выбор."],
        ["Языковая лаборатория","Возьми предложение из собственного текста или книги. Найди языковой пример по теме и разбери его по подходящим признакам."],
        ["Преобразуй конструкцию","Составь пару похожих языковых примеров. Измени форму слова или конструкцию и объясни, как изменились значение или грамматика."],
        ["Словарные карточки","Создай карточки для трёх терминов урока: термин, определение, собственный пример и частая ошибка."],
        ["Исправь и объясни","Придумай два предложения с типичной ошибкой по теме, исправь их и объясни правило."],
        ["Сравни языковые случаи","Подбери два похожих языковых случая, которые легко перепутать. Сравни общий признак, отличие и примеры."],
        ["Связный мини-текст","Напиши текст из 5–7 предложений. Примени материал урока не менее трёх раз и отметь эти места."]
      ],
      math:[
        ["Составь и реши задачу","Придумай практическую задачу, для решения которой нужна эта тема. Запиши условие, решение по шагам и ответ."],
        ["Обратная задача","Измени условие своей задачи так, чтобы известным стал прежний ответ, а найти пришлось исходное значение. Реши новую задачу."],
        ["Проверь чужое решение","Запиши решение примера по теме с одной намеренной ошибкой. Найди её, объясни и покажи исправленный ход решения."],
        ["Оцени до вычисления","Составь пример по теме. Сначала оцени результат, затем вычисли точно и сравни оценку с ответом."],
        ["Найди два способа","Реши один пример двумя разными способами. Сравни их и объясни, какой удобнее и почему."],
        ["Примени в жизни","Придумай бытовую ситуацию про покупки, время, расстояние, измерения или планирование. Запиши математическую модель и решение."],
        ["Задача в два шага","Составь задание по теме, где нужны минимум два связанных действия. Реши его и обоснуй порядок действий."]
      ],
      literature:[
        ["Текстовое доказательство","Выбери произведение или эпизод по теме. Укажи две детали текста и объясни, как они подтверждают твою мысль. Не переписывай большие фрагменты."],
        ["Портрет героя или образа","Составь характеристику героя, рассказчика или художественного образа. Укажи поступок либо деталь и объясни её значение."],
        ["Тема и главная мысль","Сформулируй тему и главную мысль произведения или эпизода. Объясни разницу между этими формулировками."],
        ["Сравни два образа","Сравни двух героев, образа или эпизода. Найди два сходства и два различия, подтверждая их деталями."],
        ["Художественный язык","Найди выразительный языковой приём в произведении. Объясни, какое впечатление он создаёт и как влияет на смысл."],
        ["Измени точку зрения","Перескажи эпизод с точки зрения другого участника событий. Сохрани факты, но покажи, как меняется восприятие."],
        ["Редактор книжной полки","Придумай альтернативное название произведения или эпизода. Напиши аннотацию из 4–5 предложений и обоснуй название."]
      ],
      english:[
        ["Пять собственных предложений","Напиши пять предложений на английском по теме. Используй тематическую лексику и две изученные грамматические конструкции."],
        ["Составь диалог","Напиши диалог на английском из 6–8 реплик по ситуации темы: начало, основная часть и естественное завершение."],
        ["Задай вопросы и ответь","Составь три разных вопроса на английском по теме и дай на каждый полный ответ. Следи за порядком слов."],
        ["Преобразуй предложения","Возьми три собственных предложения и преобразуй их: вопрос, отрицание или подходящая грамматическая форма."],
        ["Переведи без дословности","Составь небольшой текст из четырёх предложений на русском по теме и переведи его на английский естественно, а не слово в слово."],
        ["Словарные карточки","Подготовь карточки для пяти слов или выражений: английская форма, перевод, собственный пример и типичное сочетание."],
        ["Короткое сообщение","Напиши сообщение на английском объёмом 50–70 слов по ситуации темы. Проверь связность, времена, артикли и пунктуацию."]
      ],
      "history-russia":[
        ["Составь хронологию","Составь последовательность из 3–5 событий или этапов по теме. Даты указывай только при наличии опоры в учебном материале."],
        ["Причина и последствия","Построй цепочку: предпосылка → причина → событие → ближайшее последствие → более широкое изменение."],
        ["Участники и интересы","Назови основные группы или участников темы. Для каждого укажи интерес, возможности и результат действий."],
        ["История на карте","Найди на исторической карте места по теме. Опиши их положение и объясни влияние географии на события."],
        ["Сравни до и после","Сравни положение территории или общества до и после процесса по трём критериям: власть, хозяйство, общество или культура."],
        ["Факт или оценка","Составь проверяемое историческое утверждение и отдельную оценку. Объясни разницу между ними."],
        ["Вывод историка","Напиши вывод из 4–6 предложений: что изменилось, что сохранилось и какой факт подтверждает вывод."]
      ],
      "world-history":[
        ["Составь хронологию","Составь последовательность из 3–5 событий или этапов. Не смешивай регионы и эпохи; даты указывай только при наличии опоры."],
        ["Причинно-следственная цепочка","Построй цепочку: условия → причина → событие или процесс → последствия → долгосрочное влияние."],
        ["Сравни общества","Сравни два общества, государства или культурных явления по трём общим критериям и сформулируй итог."],
        ["Участники и интересы","Выбери участников или социальные группы. Объясни их интересы, возможности и влияние действий на результат."],
        ["География истории","Определи территории и географические объекты по теме. Объясни влияние положения, ресурсов или соседства."],
        ["Факт или интерпретация","Составь два проверяемых факта и одну возможную интерпретацию. Объясни, почему это разные вещи."],
        ["Объясни пропустившему урок","Напиши короткий связный ответ: исторический контекст, главное явление, последствия и значение."]
      ],
      geography:[
        ["Работа с картой","Найди на карте объект или территорию по теме. Опиши положение относительно сторон горизонта, соседних объектов и ориентиров."],
        ["Географическая схема","Создай схему по теме, подпиши основные элементы и стрелками покажи связи между ними."],
        ["Сравни природные объекты","Сравни два объекта или процесса по расположению, основным признакам, сходствам и различиям."],
        ["Объясни природный процесс","Опиши процесс: условия → что происходит → результат → влияние на людей или природу."],
        ["Прочитай данные","Подбери таблицу, диаграмму, условные знаки или числовые данные по теме. Запиши три наблюдения и вывод."],
        ["Практическая географическая задача","Придумай ситуацию, где знания помогают выбрать маршрут, место для объекта, способ использования ресурса или оценить риск."],
        ["Географический словарь","Составь словарь из пяти терминов темы. Для каждого дай определение и пример применения."]
      ],
      biology:[
        ["Классифицируй объекты","Подбери четыре объекта по теме и распредели их по группам. Объясни признак классификации."],
        ["Схема строения или процесса","Нарисуй или опиши схему по теме. Подпиши основные части и связи между ними."],
        ["Строение и функция","Выбери структуру, орган или организм по теме. Объясни связь строения и функции."],
        ["Сравни биологические объекты","Сравни два организма, структуры или процесса по трём биологическим признакам."],
        ["План наблюдения","Предложи безопасный план наблюдения: цель, что наблюдать, какие данные записать и как сделать вывод."],
        ["Биология вокруг нас","Найди проявление темы в природе или повседневной жизни. Опиши условия, процесс и значение."],
        ["Биологический вывод","Сформулируй три вывода: о строении, функции или процессе и связи с окружающей средой."]
      ],
      art:[
        ["Эскиз композиции","Сделай эскиз по теме. Набросай 2–3 варианта расположения главных элементов и выбери лучший."],
        ["Исследуй цвет","Создай цветовую палитру для работы по теме. Подпиши основные цвета, контраст и настроение."],
        ["Выбери художественную технику","Опиши подходящую технику или материал. Сравни её с одной альтернативой и объясни выбор."],
        ["Разбери произведение","Выбери произведение искусства по теме. Опиши композицию, детали, цвет или линию и впечатление зрителя."],
        ["Свет, форма и пространство","Сделай зарисовку предмета или пространства. Отметь, как переданы форма, пропорции, глубина или светотень."],
        ["Два художественных решения","Предложи два визуальных решения одной задачи и сравни композицию, выразительность и сложность."],
        ["Подпись к выставке","Напиши музейную подпись к работе: название, техника, главная идея и один художественный приём."]
      ],
      music:[
        ["Активное слушание","Выбери фрагмент по теме. Послушай его дважды и запиши, что меняется в звучании от начала к концу."],
        ["Разбери звучание","Опиши музыкальный пример: темп, динамику, характер, состав исполнителей или инструменты."],
        ["Ритмический рисунок","Придумай или запиши простой ритмический рисунок по теме. Объясни его влияние на характер музыки."],
        ["Музыка и настроение","Подбери два фрагмента с разным настроением и сравни средства выразительности."],
        ["Состав исполнителей","Определи, какие голоса или инструменты подходят к произведению по теме. Объясни роль каждого."],
        ["Сравни жанры или формы","Сравни два близких жанра, формы или вида музыкальной деятельности: цель, признаки и пример."],
        ["Музыкальная рекомендация","Подготовь рекомендацию из 4–5 предложений и объясни, на что слушателю обратить внимание."]
      ],
      technology:[
        ["Проект изделия","Придумай полезное изделие по теме. Опиши пользователя, проблему и требования к результату."],
        ["Подбери материалы","Подбери материалы и инструменты. Сравни два материала по прочности, удобству, стоимости или безопасности."],
        ["План операций","Составь последовательный план работы: подготовка, основные операции, проверка и завершение."],
        ["Оценка рисков","Составь чек-лист безопасности. Укажи риски и конкретные меры, помогающие их избежать."],
        ["Испытай прототип","Опиши проверку прототипа. Задай три критерия качества и предложи способ проверки каждого."],
        ["Ресурсы и расчёт","Оцени необходимые материалы, инструменты и время. Раздели обязательные и дополнительные ресурсы."],
        ["Улучши решение","Предложи два улучшения изделия или проекта и объясни, как проверить их пользу."]
      ],
      pe:[
        ["Подготовь разминку","Составь короткую безопасную разминку перед навыком по теме. Укажи порядок спокойных движений."],
        ["Разложи технику на шаги","Опиши двигательный навык в 4–6 шагах. Отметь положение корпуса, рук или ног, где это важно."],
        ["Правила и игровая ситуация","Придумай игровую ситуацию по теме и объясни, какое правило решит её честно и безопасно."],
        ["Чек-лист безопасности","Составь пять правил безопасности: пространство, инвентарь, одежда, разминка и самочувствие."],
        ["Оцени технику","Опиши три признака правильного выполнения навыка и две частые ошибки со способом исправления."],
        ["План постепенной тренировки","Составь умеренный план освоения навыка на три коротких занятия и опиши оценку прогресса."],
        ["Командная работа","Опиши, как участники команды помогают друг другу. Приведи три примера честного и уважительного поведения."]
      ]
    };
    const taskArticle=articlePool.find(function(article){
      return Array.isArray(article.sections)&&article.sections.length;
    });
    const taskSections=taskArticle?taskArticle.sections.filter(function(section){return sectionParagraphs(section).length;}):[];
    const taskContext=function(section){
      const paragraph=section?cleanText(sectionParagraphs(section).join(" ")):"";
      return paragraph.length>155?paragraph.slice(0,152).trimEnd()+"…":paragraph;
    };
    const domainTasks=(domain[subject.id]||domain.russian).map(function(item,index){
      const section=taskSections.length?taskSections[index%taskSections.length]:null;
      const sectionName=section?cleanText(section.title):title;
      const evidence=taskContext(section);
      return {
        title:item[0]+(sectionName&&sectionName!==title?" · "+sectionName:""),
        prompt:item[1]+" Выполни работу на конкретном материале урока «"+title+"». Используй пример «"+example+"». Также опирайся на подраздел «"+sectionName+"»"+(evidence?" и его мысль: «"+evidence+"».":".")+" Не ограничивайся общим рассуждением: покажи свой результат, объясни ход работы и сделай вывод.",
        checks:checks.slice()
      };
    });
    if(tailored.length>=12)return tailored.slice(0,12);
    return tailored.concat(domainTasks).slice(0,12);
  }
  function renderWrittenPracticeTask(task, number, fieldName, savedAnswers, total) {
    const value=savedAnswers[fieldName]||"";
    const steps=Array.isArray(task.steps)&&task.steps.length?"<ol>"+task.steps.map(function(step){return "<li>"+esc(step)+"</li>";}).join("")+"</ol>":"";
    return "<article class=\"practice-task practice-written-task\"><div class=\"written-task-top\"><span class=\"question-number\">ЗАДАНИЕ "+number+" ИЗ "+total+"</span><span class=\"written-task-type\">ПИСЬМЕННАЯ ПРАКТИКА</span></div>"+
      "<h3>"+esc(task.title)+"</h3><p class=\"written-task-prompt\">"+esc(task.prompt)+"</p>"+steps+
      "<textarea class=\"practice-response\" data-practice-write=\""+esc(fieldName)+"\" rows=\"3\" placeholder=\"Запиши свой ответ здесь. Он сохранится в этом браузере.\">"+esc(value)+"</textarea>"+
      "<details class=\"practice-checklist\"><summary>Критерии самопроверки</summary><ul>"+(task.checks||[]).map(function(item){return "<li>"+esc(item)+"</li>";}).join("")+"</ul></details></article>";
  }
  function normalizePracticeAnswer(value) {
    return String(value==null?"":value)
      .normalize("NFKC")
      .toLocaleLowerCase("ru")
      .replace(/ё/g,"е")
      .replace(/[«»„“”"']/g,"")
      .replace(/([0-9])[,.]([0-9])/g,"$1§$2")
      .replace(/[.,!?;:()[\]{}]/g," ")
      .replace(/§/g,".")
      .replace(/[–—−]/g,"-")
      .replace(/\s+/g," ")
      .trim();
  }
  function numericPracticeAnswer(value) {
    const text=String(value==null?"":value).replace(/\s+/g,"").replace(",",".");
    const fraction=text.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if(fraction) {
      const denominator=Number(fraction[2]);
      if(!denominator)return null;
      return Number(fraction[1])/denominator;
    }
    if(/^[-+]?\d+(?:\.\d+)?$/.test(text))return Number(text);
    return null;
  }
  function isPracticeAnswerCorrect(question,response) {
    const expected=[];
    if(question && Array.isArray(question.options) && Number.isInteger(question.answer))expected.push(question.options[question.answer]);
    if(question && Array.isArray(question.expectedAnswers))expected.push.apply(expected,question.expectedAnswers);
    if(question && Array.isArray(question.acceptedAnswers))expected.push.apply(expected,question.acceptedAnswers);
    if(question && Array.isArray(question.aliases))expected.push.apply(expected,question.aliases);
    const actual=normalizePracticeAnswer(response);
    if(!actual)return false;
    return expected.some(function(value){
      const candidate=normalizePracticeAnswer(value);
      if(candidate===actual)return true;
      const actualNumber=numericPracticeAnswer(actual);
      const candidateNumber=numericPracticeAnswer(candidate);
      return actualNumber!==null && candidateNumber!==null && Math.abs(actualNumber-candidateNumber)<=1e-9;
    });
  }
  function renderPracticeTab(subject,topic,articles) {
    const savedChecks=loadPracticeChecks();
    const tasks=getLessonPracticeTasks(subject,topic,state.unitIndex,state.topicIndex,articles);
    const questions=tasks.map(function(task,i){
      const qState=savedChecks[String(i)]||{};
      const checked=Boolean(qState.checked && typeof qState.text==="string" && qState.text.trim());
      const correct=checked&&Boolean(qState.correct);
      const answer=String(qState.text||"");
      const expected=task.displayAnswer ||
        (Array.isArray(task.options)?task.options[task.answer]:"") ||
        (Array.isArray(task.expectedAnswers)?task.expectedAnswers[0]:"") ||
        (Array.isArray(task.acceptedAnswers)?task.acceptedAnswers[0]:"");
      const exerciseType=task.exerciseType?'<small class="practice-source">Формат упражнения: '+esc(task.exerciseType)+'</small>':"";
      const source=task.source?'<small class="practice-source">'+esc(task.source)+'</small>':"";
      const feedback=checked?(correct
        ?"<strong>Верно.</strong><p>"+esc(task.explanation||"Ответ принят.")+"</p>"
        :"<strong>Пока неверно.</strong><p>Правильный ответ: <b>"+esc(expected)+"</b>.</p><p>"+esc(task.explanation||"Вернись к теории и попробуй ещё раз.")+"</p>"):"";
      return "<article class=\"practice-task practice-question\">"+
        "<div class=\"question-number\">ЗАДАНИЕ "+(i+1)+" ИЗ "+tasks.length+"</div>"+
        "<h3>"+esc(task.prompt)+"</h3>"+exerciseType+source+
        "<label class=\"practice-answer-label\"><span class=\"sr-only\">Твой ответ</span>"+
        "<input type=\"text\" class=\"practice-answer-input\" data-practice-answer=\""+i+"\" value=\""+esc(answer)+"\" placeholder=\"Введи ответ\" autocomplete=\"off\" autocapitalize=\"sentences\" spellcheck=\"false\"></label>"+
        "<div class=\"practice-question-actions\"><button type=\"button\" class=\"btn soft small\" data-practice-check=\""+i+"\">Проверить</button></div>"+
        "<div class=\"practice-feedback "+(checked?(correct?"is-correct":"is-incorrect"):"")+'" data-practice-feedback="'+i+'" '+(checked?"":"hidden")+">"+feedback+"</div>"+
        "</article>";
    }).join("");
    const total=tasks.length;
    const checkedCount=tasks.reduce(function(sum,q,i){const r=savedChecks[String(i)]||{};return sum+(r.checked&&typeof r.text==="string"&&r.text.trim()?1:0);},0);
    const correctCount=tasks.reduce(function(sum,q,i){const r=savedChecks[String(i)]||{};return sum+(r.checked&&typeof r.text==="string"&&r.text.trim()&&r.correct?1:0);},0);
    return '<div class="practice-content">'+
      '<div class="practice-summary"><strong>'+total+' заданий</strong><span>'+checkedCount+' проверено · '+correctCount+' верно</span></div>'+
      (total
        ?'<section class="practice-tasks"><div class="section-head"><h2>Практика по учебнику</h2></div>'+questions+'</section>'
        :'<div class="empty-state"><div class="empty-icon">§</div><h3>Задания пока не подтверждены</h3><p>Мы добавим практику после сверки с выбранным учебником: ISBN, параграф и номер упражнения. Задания, придуманные только по теории, здесь не показываются.</p></div>')+
    '</div>';
  }

  function renderLessonLearningGuide(topic,articles) {
    const theory=(articles||[]).filter(function(article){return article.kind==="theory";});
    const lead=theory[0]||(articles||[])[0]||null;
    const leadSection=lead&&Array.isArray(lead.sections)?lead.sections.find(function(section){return Array.isArray(section.paragraphs)&&section.paragraphs.length;}):null;
    const plainTheory=Array.isArray(topic.theory)
      ?topic.theory.map(function(item){return String(item||"").trim();}).filter(Boolean)
      :(typeof topic.theory==="string"
        ?topic.theory.split(/(?<=[.!?])\s+/).map(function(item){return item.trim();}).filter(Boolean)
        :[]);
    const shorten=function(value,max){
      const text=String(value||"").replace(/\s+/g," ").trim();
      return text.length>max?text.slice(0,max-1).trimEnd()+"…":text;
    };
    const idea=shorten(lead&&(lead.summary||(leadSection&&leadSection.paragraphs[0]))||plainTheory[0]||("Разберись, что означает тема «"+topic.title+"» и как её основные понятия связаны между собой."),270);
    const example=shorten(topic.example||"Придумай собственную ситуацию, в которой можно применить правило или понятие из этой темы.",270);
    const firstQuestion=topic.questions&&topic.questions[0];
    const check=shorten(firstQuestion&&firstQuestion.q||"Сформулируй объяснение темы своими словами и приведи пример.",220);
    return "<section class=\"lesson-learning-guide\" aria-label=\"План самостоятельного изучения темы\">"+
      "<div class=\"learning-guide-title\"><div class=\"eyebrow\">МАРШРУТ САМОСТОЯТЕЛЬНОГО ОБУЧЕНИЯ</div><h2>Как освоить эту тему</h2><p>Не нужно угадывать, с чего начать: двигайся от объяснения к примеру, а затем проверь понимание.</p></div>"+
      "<div class=\"learning-guide-grid\">"+
      "<article class=\"learning-guide-step\"><span>01 · РАЗОБРАТЬСЯ</span><strong>"+esc(lead&&lead.title||topic.title)+"</strong><p>"+esc(idea)+"</p></article>"+
      "<article class=\"learning-guide-step\"><span>02 · ПРИМЕНИТЬ</span><strong>Разобрать пример</strong><p>"+esc(example)+"</p></article>"+
      "<article class=\"learning-guide-step\"><span>03 · ПРОВЕРИТЬ</span><strong>Ответить без подсказки</strong><p>"+esc(check)+"</p></article>"+
      "</div><p class=\"learning-guide-foot\">После теории открой практику: сначала письменные задания, затем короткая проверка с объяснением ответов.</p></section>";
  }
  function lessonPage() {
    const s=currentSubject(),u=currentUnit(),t=currentTopic(); if(!s||!u||!t)return coursesPage();
    const articles=getTheoryArticles(s,state.unitIndex,state.topicIndex,t);
    const selected=state.selectedTheoryArticle?articles.find(function(item){return item.id===state.selectedTheoryArticle;}):null;
    const selectedIndex=selected?articles.indexOf(selected):0;
    const tab=state.lessonTab==="practice"?"practice":"theory";
    const practiceCount=lessonPracticeTaskCount(t,s,state.unitIndex,state.topicIndex,articles);
    const content=tab==="practice"
      ?renderPracticeTab(s,t,articles)
      :(selected?renderTheoryArticle(selected,selectedIndex,articles.length,s,state.unitIndex,state.topicIndex,articles):renderTheoryLibrary(articles,s,state.unitIndex,state.topicIndex));
    return '<button class="back-link" data-page="unit">← '+esc(u.title)+'</button>'+
      '<div class="lesson-topline"><span class="lesson-subject">'+esc(s.name)+'</span><span class="lesson-count">Урок '+(state.topicIndex+1)+' из '+u.topics.length+'</span></div>'+
      '<h1 class="lesson-title">'+esc(t.title)+'</h1>'+
      '<p class="lesson-meta">'+articles.length+' теоретических материалов · '+practiceCount+' практических заданий</p>'+
      '<nav class="lesson-tabs" aria-label="Материалы урока"><button class="lesson-tab '+(tab==="theory"?"active":"")+'" data-lesson-tab="theory">Теория<span class="theory-progress-ring" data-theory-progress aria-label="Теория ещё не прочитана"></span></button><button class="lesson-tab '+(tab==="practice"?"active":"")+'" data-lesson-tab="practice">Практика</button></nav>'+
      '<div class="lesson-content">'+content+'</div>'+
      '<div class="lesson-bottom-nav"><button class="btn outline" data-prev-topic="1" '+(state.topicIndex===0?'disabled':'')+'>← Предыдущий урок</button><button class="btn outline" data-next-topic="1" '+(state.topicIndex===u.topics.length-1?'disabled':'')+'>Следующий урок →</button></div>';
  }

  function startUnitTest() {
    const s=currentSubject(),u=currentUnit();
    if(!s||!u)return;
    const all=[];
    u.topics.forEach(function(t,ti){
      getVerifiedTopicQuestions(t,s).forEach(function(q,qi){
        all.push({q:q.q,options:q.options,answer:q.answer,why:q.why,topicIndex:ti,questionIndex:qi,source:q.source});
      });
    });
    if(!all.length){
      notify("Проверочная работа появится после сверки вопросов с упражнениями выбранного учебника.");
      return;
    }
    state.quiz={kind:"unit",subjectId:s.id,unitIndex:state.unitIndex,topicIndex:null,title:u.title,questions:makeQuizVariant(all),saved:false};
    state.answers={};state.page="quiz";render();
  }
  function renderUnitQuizTopicResults(quiz) {
    const subject=subjectById(quiz.subjectId);
    const unit=subject&&subject.units[quiz.unitIndex];
    if(!unit)return "";
    const rows=unit.topics.map(function(topic,topicIndex){
      let total=0,correct=0;
      quiz.questions.forEach(function(question,questionIndex){
        if(question.topicIndex===topicIndex){
          total++;
          if(state.answers[questionIndex]===question.answer)correct++;
        }
      });
      const mastered=total>0&&correct===total;
      return "<article class=\"topic-result-row "+(mastered?"is-mastered":"needs-review")+"\"><div class=\"topic-result-info\"><strong>"+esc(topic.title)+"</strong><small>"+correct+" из "+total+" правильных ответов · "+(mastered?"вопросы по теме решены верно":"стоит вернуться к объяснению")+"</small></div><button class=\"btn outline small\" data-review-topic=\""+topicIndex+"\">Открыть тему</button></article>";
    }).join("");
    return "<section class=\"unit-topic-results\"><div class=\"section-head\"><div><h2>Результат по каждой теме</h2><p>Здесь видно, какие темы уже получились, а какие лучше повторить отдельно.</p></div></div>"+rows+"</section>";
  }
  function quizPage() {
    const quiz=state.quiz;if(!quiz)return coursesPage();
    const s=subjectById(quiz.subjectId);
    let html=journeyNav(4)+'<button class="back-link" data-page="unit">← Вернуться к разделу</button>'+
      '<div class="quiz-header"><div><div class="eyebrow">ИТОГОВОЕ ТЕСТИРОВАНИЕ</div><h1>'+esc(quiz.title)+'</h1><p class="subtitle">Проверка по всем урокам раздела · '+esc(s.name)+'</p></div><span class="pill">'+quiz.questions.length+' вопросов</span></div>';
    if(quiz.saved) {
      const good=quiz.questions.reduce(function(n,q,i){return n+(state.answers[i]===q.answer?1:0);},0);
      const percent=Math.round(good/quiz.questions.length*100);
      html+='<div class="result-banner '+(percent>=60?'passed':'retry')+'"><div class="result-score">'+percent+'%</div><div><strong>'+(percent>=60?'Проверка пройдена':'Нужно повторить материал')+'</strong><p>'+good+' из '+quiz.questions.length+' правильных ответов. '+(percent>=60?'Результат сохранён в прогрессе.':'Вернись к урокам раздела и попробуй ещё раз.')+'</p></div></div>';
      if(quiz.kind==="unit")html+=renderUnitQuizTopicResults(quiz);
    }
    html+='<div class="quiz-list">';
    quiz.questions.forEach(function(q,i){
      const selected=state.answers[i];
      const isCorrect=selected===q.answer;
      html+='<section class="quiz-question"><div class="question-number">ВОПРОС '+(i+1)+'</div><h3>'+esc(q.q)+'</h3><div class="answer-list">';
      q.options.forEach(function(option,oi){
        const checked=selected===oi;
        let cls="answer-option";
        if(quiz.saved&&oi===q.answer)cls+=" answer-correct";
        else if(quiz.saved&&checked&&!isCorrect)cls+=" answer-wrong";
        html+='<label class="'+cls+'"><input type="radio" name="q'+i+'" value="'+oi+'" data-q="'+i+'" '+(checked?'checked':'')+' '+(quiz.saved?'disabled':'')+'><span>'+esc(option)+'</span>'+(quiz.saved&&oi===q.answer?'<b>✓</b>':'')+'</label>';
      });
      if(quiz.saved)html+='<div class="answer-explanation">'+esc(q.why)+'</div>';
      html+='</div></section>';
    });
    html+='</div>';
    if(!quiz.saved)html+='<div class="quiz-footer"><span>Выбери один ответ в каждом вопросе.</span><button class="btn" id="submitQuiz">Проверить ответы →</button></div>';
    else html+='<div class="quiz-footer"><span>Ответы проверены. Результат сохранён.</span><div class="button-row"><button class="btn outline" data-retake-quiz="1">Новый вариант ↻</button><button class="btn" data-page="unit">Вернуться к разделу →</button></div></div>';
    return html;
  }
  function submitQuiz() {
    const quiz=state.quiz;if(!quiz||quiz.saved)return;
    const missing=quiz.questions.some(function(q,i){return typeof state.answers[i]!=="number";});
    if(missing){notify("Ответь на каждый вопрос перед проверкой.");return;}
    const good=quiz.questions.reduce(function(n,q,i){return n+(state.answers[i]===q.answer?1:0);},0);
    const percent=good/quiz.questions.length*100;
    quiz.saved=true;
    if(!quiz.savedCounted) {
      state.progress.testsPassed+=1;
      if(quiz.kind==="topic"&&percent>=60) {
        const key=topicKey(quiz.subjectId,quiz.unitIndex,quiz.topicIndex);
        if(state.progress.completed.indexOf(key)<0)state.progress.completed.push(key);
      } else if(quiz.kind==="unit") {
        const topicScores={};
        quiz.questions.forEach(function(question,questionIndex){
          const index=String(question.topicIndex);
          if(!topicScores[index])topicScores[index]={total:0,correct:0};
          topicScores[index].total++;
          if(state.answers[questionIndex]===question.answer)topicScores[index].correct++;
        });
        Object.keys(topicScores).forEach(function(index){
          const result=topicScores[index];
          if(result.total>0&&result.correct===result.total) {
            const key=topicKey(quiz.subjectId,quiz.unitIndex,Number(index));
            if(state.progress.completed.indexOf(key)<0)state.progress.completed.push(key);
          }
        });
      }
      state.progress.completedTopics=state.progress.completed.length;
      state.progress.history.unshift({title:quiz.title,subject:subjectById(quiz.subjectId).name,kind:quiz.kind,score:good,total:quiz.questions.length,date:new Date().toLocaleDateString("ru-RU")});
      state.progress.history=state.progress.history.slice(0,30);
      quiz.savedCounted=true;
    }
    save();render();
  }
    function progressPage() {
    const history=state.progress.history.length ? '<div class="history-list">'+state.progress.history.map(function(item){
      return '<div class="history-row"><span class="history-mark">'+(item.score/item.total>=.6?'✓':'↻')+'</span><span><strong>'+esc(item.title)+'</strong><small>'+esc(item.subject)+' · '+esc(item.date)+'</small></span><b>'+item.score+'/'+item.total+'</b></div>';
    }).join("")+'</div>' : '<div class="empty-state"><div class="empty-icon">◷</div><h3>История пока пуста</h3><p>Пройди тест после любой темы, и здесь появятся результаты.</p><button class="btn soft" data-page="courses">Открыть предметы</button></div>';
    const subjectProgress=DATA.subjects.map(function(subject){
      let total=0,done=0;
      subject.units.forEach(function(unit,ui){unit.topics.forEach(function(topic,ti){total++;if(topicIsDone(subject.id,ui,ti))done++;});});
      const testPercent=Math.round(done/Math.max(1,total)*100);
      return '<div class="subject-progress-row"><div class="subject-progress-title"><strong>'+esc(subject.name)+'</strong><b>'+testPercent+'% тестов</b></div><div class="progress-track"><div class="progress-fill" style="width:'+testPercent+'%"></div></div><small>'+done+'/'+total+' тем сдано по тесту</small></div>';
    }).join("");
    return header("Мой прогресс","Здесь собраны результаты тестов и история обучения.","Личный кабинет")+
      statsMarkup()+
      '<section class="section panel"><div class="panel-title"><h2>Результаты по предметам</h2><span class="pill">6 класс</span></div><div class="subject-progress-list">'+subjectProgress+'</div></section>'+
      '<section class="section panel"><div class="panel-title"><h2>История тестирований</h2><span class="pill">'+state.progress.history.length+' записей</span></div>'+history+'</section>'+
      '<section class="section notice"><strong>Сохранение:</strong> результаты тестов и история попыток хранятся в браузере на этом устройстве. Серверная синхронизация будет отдельным этапом.</section>';
  }
  function render() {
    const pages={home:homePage,courses:coursesPage,books:booksPage,library:libraryPage,progress:progressPage,subject:subjectPage,unit:unitPage,lesson:lessonPage,quiz:quizPage};
    const titles={home:"Выбор класса",courses:"Выбор предмета",books:"Выбор учебника",library:"Библиотека учебников",progress:"Мой прогресс",subject:"Выбор раздела",unit:"Выбор урока",lesson:currentTopic()?currentTopic().title:"Урок",quiz:"Проверочная работа"};
    breadcrumb.textContent=titles[state.page]||titles.home;
    try {
      root.innerHTML=(pages[state.page]||homePage)();
    } catch(error) {
      console.error("[Знариум] Не удалось открыть страницу «"+state.page+"»:",error);
      root.innerHTML='<section class="page-error"><div class="page-error-mark">!</div><div><div class="eyebrow">НЕ УДАЛОСЬ ОТКРЫТЬ МАТЕРИАЛ</div><h2>Возникла ошибка при загрузке страницы</h2><p>Попробуй вернуться к списку уроков и открыть материал ещё раз. Подробности ошибки сохранены в консоли браузера.</p><button class="btn" data-page="'+(state.page==="lesson"?"unit":"home")+'">Вернуться назад</button></div></section>';
      return;
    }
    configureTheoryAutoRead();
    updateTheoryProgressIndicator();
    document.querySelectorAll(".nav-item").forEach(function(btn){
      const active=state.page==="home"?"home":(["courses","books","subject","unit","lesson","quiz"].indexOf(state.page)>=0?"courses":state.page);
      btn.classList.toggle("active",btn.dataset.page===active);
    });
  }
  root.addEventListener("click",function(event){
    const practiceCheck=event.target.closest("[data-practice-check]");
    if(practiceCheck){
      const index=Number(practiceCheck.dataset.practiceCheck);
      const topic=currentTopic();
      const subject=currentSubject();
      const articles=subject&&topic?getTheoryArticles(subject,state.unitIndex,state.topicIndex,topic):[];
      const tasks=topic?getLessonPracticeTasks(subject,topic,state.unitIndex,state.topicIndex,articles):[];
      const question=tasks[index];
      const field=root.querySelector('input[data-practice-answer="'+index+'"]');
      const feedback=root.querySelector('[data-practice-feedback="'+index+'"]');
      if(!question||!field||!feedback)return;
      const response=String(field.value||"").trim();
      if(!response){notify("Сначала введи ответ.");field.focus();return;}
      const isCorrect=isPracticeAnswerCorrect(question,response);
      const saved=loadPracticeChecks();
      saved[String(index)]={text:response,checked:true,correct:isCorrect};
      savePracticeChecks(saved);
      const expected=question.displayAnswer||(Array.isArray(question.options)?question.options[question.answer]:(question.expectedAnswers||[])[0]||(question.acceptedAnswers||[])[0]||"");
      const explanation=question.explanation||question.why||"Вернись к теории и попробуй ещё раз.";
      feedback.className="practice-feedback "+(isCorrect?"is-correct":"is-incorrect");
      feedback.innerHTML=isCorrect
        ?"<strong>Верно.</strong><p>"+esc(explanation)+"</p>"
        :"<strong>Пока неверно.</strong><p>Правильный ответ: <b>"+esc(expected)+"</b>.</p><p>"+esc(explanation)+"</p>";
      feedback.hidden=false;
      return;
    }
    const bookChoice=event.target.closest("[data-book-choice]");
    if(bookChoice){const parts=bookChoice.dataset.bookChoice.split("::");chooseBook(parts[0],parts[1]);return;}
    const lessonTab=event.target.closest("[data-lesson-tab]");
    if(lessonTab){state.lessonTab=lessonTab.dataset.lessonTab;render();return;}
    const theoryCard=event.target.closest("[data-open-theory]");
    if(theoryCard){state.selectedTheoryArticle=theoryCard.dataset.openTheory;state.lessonTab="theory";window.scrollTo(0,0);render();return;}
    if(event.target.closest("[data-back-theory]")){state.selectedTheoryArticle=null;window.scrollTo(0,0);render();return;}
    if(event.target.closest("[data-prev-topic]")){if(state.topicIndex>0){state.topicIndex--;state.lessonTab="theory";state.selectedTheoryArticle=null;render();}return;}
    if(event.target.closest("[data-next-topic]")){const u=currentUnit();if(u&&state.topicIndex<u.topics.length-1){state.topicIndex++;state.lessonTab="theory";state.selectedTheoryArticle=null;render();}return;}
    const reviewTopic=event.target.closest("[data-review-topic]");
    if(reviewTopic&&state.quiz) {
      state.subjectId=state.quiz.subjectId;
      state.unitIndex=state.quiz.unitIndex;
      state.topicIndex=Number(reviewTopic.dataset.reviewTopic);
      state.lessonTab="theory";
      state.selectedTheoryArticle=null;
      state.page="lesson";
      render();
      return;
    }
    const page=event.target.closest("[data-page]");
    if(page){setPage(page.dataset.page);return;}
    const grade=event.target.closest("[data-grade]");
    if(grade){chooseGrade(Number(grade.dataset.grade));return;}
    const subj=event.target.closest("[data-subject]");
    if(subj){chooseSubject(subj.dataset.subject);return;}
    const unit=event.target.closest("[data-unit]");
    if(unit){openUnit(Number(unit.dataset.unit));return;}
    const topic=event.target.closest("[data-topic]");
    if(topic){openTopic(state.unitIndex,Number(topic.dataset.topic));return;}
    if(event.target.closest("[data-unit-test]")){startUnitTest();return;}
    if(event.target.closest("[data-retake-quiz]")){if(state.quiz){state.quiz.saved=false;state.quiz.savedCounted=false;state.quiz.questions=makeQuizVariant(state.quiz.questions);state.answers={};render();}return;}
    if(event.target.closest("#submitQuiz")){submitQuiz();return;}
  },true);
  root.addEventListener("keydown",function(event){
    const field=event.target;
    if(event.key==="Enter" && field && field.matches("input[data-practice-answer]")) {
      event.preventDefault();
      const button=root.querySelector('[data-practice-check="'+field.dataset.practiceAnswer+'"]');
      if(button)button.click();
    }
  });
  root.addEventListener("input",function(event){
    const field=event.target;
    if(field.matches("input[data-practice-answer]")){
      const index=String(field.dataset.practiceAnswer);
      const saved=loadPracticeChecks();
      saved[index]={text:field.value,checked:false,correct:false};
      savePracticeChecks(saved);
      const feedback=root.querySelector('[data-practice-feedback="'+index+'"]');
      if(feedback){feedback.hidden=true;feedback.className="practice-feedback";feedback.innerHTML="";}
      return;
    }
  });
  root.addEventListener("change",function(event){
    const input=event.target;
    if(input.matches("input[type=radio][data-q]"))state.answers[Number(input.dataset.q)]=Number(input.value);
    if(input.matches("input[type=radio][data-practice-q]")) {
      const index=Number(input.dataset.practiceQ);
      setPracticeCheck(index,Number(input.value),false);
      const feedback=root.querySelector('[data-practice-feedback="'+index+'"]');
      if(feedback) {
        feedback.hidden=true;
        feedback.className="practice-feedback";
        feedback.innerHTML="";
      }
    }
  });
  document.querySelectorAll(".nav-item").forEach(function(btn){btn.addEventListener("click",function(){setPage(btn.dataset.page);});});
  document.querySelector(".brand").addEventListener("click",function(event){event.preventDefault();setPage("home");});
  document.getElementById("mobileMenu").addEventListener("click",function(){document.getElementById("sidebar").classList.toggle("open");});
  search.addEventListener("keydown",function(event){
    if(event.key==="Enter"&&search.value.trim()) {
      const query=search.value.trim().toLocaleLowerCase("ru");
      for(let si=0;si<DATA.subjects.length;si++){
        const s=DATA.subjects[si];
        if(s.name.toLocaleLowerCase("ru").includes(query)){chooseSubject(s.id);return;}
        for(let ui=0;ui<s.units.length;ui++){
          for(let ti=0;ti<s.units[ui].topics.length;ti++){
            const t=s.units[ui].topics[ti];
            if(t.title.toLocaleLowerCase("ru").includes(query)) {
              state.subjectId=s.id;state.unitIndex=ui;state.topicIndex=ti;state.selectedTheoryArticle=null;state.page="lesson";render();return;
            }
          }
        }
      }
      notify("Тема не найдена в каталоге 6 класса.");
    }
    if(event.key==="Escape")search.value="";
  });
  document.addEventListener("keydown",function(event){
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();search.focus();}
    if(event.key==="Escape")document.getElementById("sidebar").classList.remove("open");
  });
  function runSelfStudyAudit() {
    const report={grade:6,subjects:0,lessons:0,theoryWords:0,practiceTasks:0,lessonsWithShortTheory:[],lessonsWithWeakQuestions:[],lessonsWithMissingExamples:[],lessonsWithWrongPracticeCount:[],bookCards:BOOK_MAP.books.length,exactOutlines:0};
    const previous={subjectId:state.subjectId,unitIndex:state.unitIndex,topicIndex:state.topicIndex};
    const countWords=function(value){return (String(value||"").match(/[A-Za-zА-Яа-яЁё0-9]+(?:[-’'][A-Za-zА-Яа-яЁё0-9]+)*/g)||[]).length;};
    try {
      report.subjects=DATA.subjects.length;
      report.exactOutlines=BOOK_MAP.books.filter(function(book){return book.exactOutlineVerified===true||book.status==="verified-exact-outline";}).length;
      DATA.subjects.forEach(function(subject){
        subject.units.forEach(function(unit,unitIndex){
          unit.topics.forEach(function(topic,topicIndex){
            report.lessons++;
            state.subjectId=subject.id;
            state.unitIndex=unitIndex;
            state.topicIndex=topicIndex;
            const articles=getTheoryArticles(subject,unitIndex,topicIndex,topic);
            const theory=articles.filter(function(article){return article.kind==="theory";});
            const theoryText=theory.map(function(article){
              const body=(article.sections||[]).map(function(section){
                return [section.title,section.paragraphs,section.bullets,section.callout,section.table&&section.table.headers,section.table&&section.table.rows].flat(Infinity).join(" ");
              }).join(" ")+" "+[article.summary,article.example&&article.example.text,article.takeaway,article.keyTerms].flat(Infinity).join(" ");
              return body;
            }).join(" ");
            const words=countWords(theoryText);
            report.theoryWords+=words;
            if(words<500)report.lessonsWithShortTheory.push({subject:subject.name,lesson:topic.title,words:words});
            const questions=Array.isArray(topic.questions)?topic.questions:[];
            const weak=questions.length<2||questions.some(function(question){
              return !question.q||!Array.isArray(question.options)||question.options.length<2||
                !Number.isInteger(question.answer)||question.answer<0||question.answer>=question.options.length||
                String(question.why||"").trim().length<12;
            });
            if(weak)report.lessonsWithWeakQuestions.push({subject:subject.name,lesson:topic.title,questions:questions.length});
            if(!String(topic.example||"").trim()||String(topic.example||"").trim().length<35)
              report.lessonsWithMissingExamples.push({subject:subject.name,lesson:topic.title});
            const practiceCount=lessonPracticeTaskCount(topic);
            report.practiceTasks+=practiceCount;
            if(practiceCount<15||practiceCount>20)report.lessonsWithWrongPracticeCount.push({subject:subject.name,lesson:topic.title,count:practiceCount});
          });
        });
      });
    } finally {
      state.subjectId=previous.subjectId;
      state.unitIndex=previous.unitIndex;
      state.topicIndex=previous.topicIndex;
    }
    report.averageTheoryWords=report.lessons?Math.round(report.theoryWords/report.lessons):0;
    report.issues=report.lessonsWithShortTheory.length+report.lessonsWithWeakQuestions.length+
      report.lessonsWithMissingExamples.length+report.lessonsWithWrongPracticeCount.length;
    return report;
  }
  window.ZNARIUM_RUN_SELF_STUDY_AUDIT=runSelfStudyAudit;
  save();
  render();
})();
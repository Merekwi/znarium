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
  function renderTheoryDiagram(key) {
    const diagrams={
      communication:
        '<div class="scheme-flow"><div class="scheme-node"><b>Говорящий</b><small>формулирует мысль</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Высказывание</b><small>цель и языковые средства</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Адресат</b><small>воспринимает смысл</small></div></div><div class="scheme-caption">На общение также влияют место, время, отношения участников и общая ситуация.</div>',
      norms:
        '<div class="scheme-grid scheme-grid-5"><div class="scheme-tile"><b>Произношение</b><small>орфоэпия</small></div><div class="scheme-tile"><b>Слово</b><small>лексика</small></div><div class="scheme-tile"><b>Форма</b><small>грамматика</small></div><div class="scheme-tile"><b>Написание</b><small>орфография</small></div><div class="scheme-tile"><b>Знаки</b><small>пунктуация</small></div></div>',
      "oral-written":
        '<div class="scheme-columns"><div class="scheme-panel"><b>Устная речь</b><ul><li>звучит</li><li>интонация и паузы</li><li>реакция собеседника</li><li>можно переспросить</li></ul></div><div class="scheme-panel"><b>Письменная речь</b><ul><li>передаётся буквами</li><li>знаки препинания</li><li>можно отредактировать</li><li>смысл должен быть понятен без интонации</li></ul></div></div><div class="scheme-caption">Диалог — обмен репликами. Монолог — развёрнутая речь одного человека.</div>',
      styles:
        '<div class="scheme-grid scheme-grid-5"><div class="scheme-tile"><b>Разговорный</b><small>общение</small></div><div class="scheme-tile"><b>Научный</b><small>объяснение</small></div><div class="scheme-tile"><b>Официальный</b><small>документы</small></div><div class="scheme-tile"><b>Публицистический</b><small>общественная тема</small></div><div class="scheme-tile"><b>Художественный</b><small>образы</small></div></div>',
      "speech-types":
        '<div class="scheme-columns scheme-columns-3"><div class="scheme-panel scheme-panel-lilac"><span class="scheme-letter">01</span><b>Описание</b><strong>Какой?</strong><small>Признаки предмета или места</small></div><div class="scheme-panel scheme-panel-blue"><span class="scheme-letter">02</span><b>Повествование</b><strong>Что произошло?</strong><small>События и их последовательность</small></div><div class="scheme-panel scheme-panel-peach"><span class="scheme-letter">03</span><b>Рассуждение</b><strong>Почему?</strong><small>Мысль, доказательства, вывод</small></div></div>',
      "text-structure":
        '<div class="scheme-flow"><div class="scheme-node"><b>Тема</b><small>о чём текст</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Основная мысль</b><small>что хочет сказать автор</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Части текста</b><small>начало, развитие, завершение</small></div></div><div class="scheme-caption">Предложения связываются по смыслу, порядку и языковым средствам.</div>',
      morpheme:
        '<div class="morpheme-word"><div class="morpheme-part morpheme-prefix"><b>под</b><small>приставка</small></div><div class="morpheme-part morpheme-root"><b>вод</b><small>корень</small></div><div class="morpheme-part morpheme-suffix"><b>н</b><small>суффикс</small></div><div class="morpheme-part morpheme-ending"><b>ый</b><small>окончание</small></div></div><div class="morpheme-base">Основа слова: <b>подводн-</b> <span>· без окончания</span></div>',
      "word-family":
        '<div class="scheme-family"><div class="scheme-root">ЛЕС</div><div class="scheme-family-branches"><span>лесной</span><span>лесник</span><span>перелесок</span></div></div><div class="scheme-contrast"><div><b>Формы слова</b><small>лес → леса → лесом</small></div><div><b>Однокоренные слова</b><small>лес → лесной → лесник</small></div></div>',
      affixes:
        '<div class="affix-line"><span class="affix-label">перед корнем</span><span class="affix-chip morpheme-prefix">приставка</span><span class="affix-chip morpheme-root">корень</span><span class="affix-chip morpheme-suffix">суффикс</span><span class="affix-chip morpheme-ending">окончание</span><span class="affix-label">в конце</span></div><div class="scheme-caption">Постфикс, например -ся, располагается после окончания или формообразующей части.</div>',
      ending:
        '<div class="scheme-columns scheme-columns-3"><div class="scheme-panel"><b>Окончание есть</b><strong>стол-а</strong><small>форма изменяется</small></div><div class="scheme-panel scheme-panel-lilac"><b>Нулевое</b><strong>стол-∅</strong><small>видно в других формах: стола</small></div><div class="scheme-panel scheme-panel-blue"><b>Нет окончания</b><strong>метро</strong><small>слово неизменяемое</small></div></div>',
      "forms-vs-words":
        '<div class="scheme-columns"><div class="scheme-panel scheme-panel-blue"><b>Формы одного слова</b><strong>книга → книги → книгой</strong><small>то же значение, меняется грамматическая форма</small></div><div class="scheme-panel scheme-panel-lilac"><b>Однокоренные слова</b><strong>книга → книжный → книжечка</strong><small>появляется новое слово и новое значение</small></div></div>',
      "analysis-steps":
        '<div class="scheme-steps"><div><span>1</span><b>Определи часть речи и форму</b></div><div><span>2</span><b>Найди окончание и основу</b></div><div><span>3</span><b>Выдели корень и аффиксы</b></div><div><span>4</span><b>Проверь значение каждой части</b></div></div>',
      "word-formation":
        '<div class="scheme-grid scheme-grid-5"><div class="scheme-tile"><b>Приставка</b><small>ехать → приехать</small></div><div class="scheme-tile"><b>Суффикс</b><small>лес → лесник</small></div><div class="scheme-tile"><b>Приставка + суффикс</b><small>окно → подоконник</small></div><div class="scheme-tile"><b>Сложение</b><small>пар + ход → пароход</small></div><div class="scheme-tile"><b>Бессуффиксный</b><small>выходить → выход</small></div></div>',
      ratio:
        '<div class="scheme-columns"><div class="scheme-panel scheme-panel-blue"><b>Отношение</b><strong>a : b</strong><small>сравнивает две величины делением</small></div><div class="scheme-panel scheme-panel-lilac"><b>Пропорция</b><strong>a : b = c : d</strong><small>равенство двух отношений</small></div><div class="scheme-panel"><b>Масштаб</b><strong>1 : n</strong><small>соотношение длины на плане и в реальности</small></div></div><div class="scheme-caption">Перед вычислением проверь, что сравниваемые величины выражены в одинаковых единицах.</div>',
      "math-map":
        '<div class="scheme-flow"><div class="scheme-node"><b>Условие</b><small>что известно</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Модель</b><small>схема, выражение или уравнение</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Решение</b><small>вычисления по правилу</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Проверка</b><small>смысл и ответ</small></div></div>',
      "language-map":
        '<div class="scheme-grid scheme-grid-5"><div class="scheme-tile"><b>Звуки</b><small>произношение</small></div><div class="scheme-tile"><b>Морфемы</b><small>строение слова</small></div><div class="scheme-tile"><b>Слова</b><small>значение</small></div><div class="scheme-tile"><b>Формы</b><small>грамматика</small></div><div class="scheme-tile"><b>Предложения</b><small>связная речь</small></div></div>',
      "english-map":
        '<div class="scheme-flow"><div class="scheme-node"><b>Who?</b><small>subject</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>What happens?</b><small>verb / tense</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Details</b><small>object, place, time</small></div></div><div class="scheme-caption">Смысл предложения помогает выбрать грамматическую форму и порядок слов.</div>',
      "literature-map":
        '<div class="scheme-grid scheme-grid-5"><div class="scheme-tile"><b>Автор</b><small>позиция</small></div><div class="scheme-tile"><b>Герой</b><small>характер</small></div><div class="scheme-tile"><b>Сюжет</b><small>события</small></div><div class="scheme-tile"><b>Деталь</b><small>художественный приём</small></div><div class="scheme-tile"><b>Идея</b><small>смысл</small></div></div>',
      "history-map":
        '<div class="scheme-flow"><div class="scheme-node"><b>Время и место</b><small>эпоха, территория</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Причины</b><small>предпосылки и интересы</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Событие</b><small>участники и ход</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Последствия</b><small>изменения</small></div></div>',
      "geography-map":
        '<div class="scheme-grid scheme-grid-5"><div class="scheme-tile"><b>Солнце</b><small>энергия</small></div><div class="scheme-tile"><b>Воздух</b><small>атмосфера</small></div><div class="scheme-tile"><b>Вода</b><small>гидросфера</small></div><div class="scheme-tile"><b>Горные породы</b><small>литосфера</small></div><div class="scheme-tile"><b>Жизнь</b><small>биосфера</small></div></div>',
      "biology-map":
        '<div class="scheme-flow"><div class="scheme-node"><b>Клетка</b><small>структурная основа</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Ткань</b><small>группа клеток</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Орган</b><small>несколько тканей</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Организм</b><small>единая система</small></div></div>',
      "art-map":
        '<div class="scheme-grid scheme-grid-5"><div class="scheme-tile"><b>Композиция</b><small>расположение</small></div><div class="scheme-tile"><b>Линия</b><small>направление</small></div><div class="scheme-tile"><b>Цвет</b><small>настроение</small></div><div class="scheme-tile"><b>Свет</b><small>объём</small></div><div class="scheme-tile"><b>Пространство</b><small>глубина</small></div></div>',
      "music-map":
        '<div class="scheme-grid scheme-grid-5"><div class="scheme-tile"><b>Мелодия</b><small>звуковой образ</small></div><div class="scheme-tile"><b>Ритм</b><small>организация времени</small></div><div class="scheme-tile"><b>Темп</b><small>скорость</small></div><div class="scheme-tile"><b>Динамика</b><small>громкость</small></div><div class="scheme-tile"><b>Тембр</b><small>окраска звука</small></div></div>',
      "technology-map":
        '<div class="scheme-steps"><div><span>1</span><b>Поставь задачу</b></div><div><span>2</span><b>Сделай эскиз и план</b></div><div><span>3</span><b>Выбери материалы</b></div><div><span>4</span><b>Изготовь изделие безопасно</b></div><div><span>5</span><b>Проверь и улучши</b></div></div>',
      "pe-map":
        '<div class="scheme-flow"><div class="scheme-node"><b>Разминка</b><small>подготовка</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Техника</b><small>правильное движение</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Нагрузка</b><small>по силам</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Восстановление</b><small>отдых и вода</small></div></div>',
      "art-composition":
        '<div class="scheme-flow"><div class="scheme-node"><b>Крупные формы</b><small>основа композиции</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Зрительный центр</b><small>главное в изображении</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Ритм</b><small>повтор и чередование</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Тон</b><small>свет и тень</small></div></div><div class="scheme-caption">Сначала выстрой большие отношения, затем уточняй детали.</div>',
      "portrait-analysis":
        '<div class="scheme-steps"><div><span>1</span><b>Наблюдение</b><small>поза, взгляд, свет, фон</small></div><div><span>2</span><b>Детали</b><small>что именно видно</small></div><div><span>3</span><b>Интерпретация</b><small>как создаётся образ</small></div><div><span>4</span><b>Вывод</b><small>подтверждённый изображением</small></div></div>',
      "folk-music":
        '<div class="scheme-flow"><div class="scheme-node"><b>Традиция</b><small>регион и сообщество</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Назначение</b><small>праздник, труд, обряд, игра</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Исполнение</b><small>голос, ритм, инструменты</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Память</b><small>передача традиции</small></div></div>',
      "orchestra-instruments":
        '<div class="scheme-grid"><div class="scheme-tile"><b>Струнные</b><small>скрипка, альт, виолончель</small></div><div class="scheme-tile"><b>Деревянные духовые</b><small>флейта, гобой, кларнет</small></div><div class="scheme-tile"><b>Медные духовые</b><small>труба, валторна, туба</small></div><div class="scheme-tile"><b>Ударные</b><small>литавры, барабаны, тарелки</small></div><div class="scheme-tile"><b>Дирижёр</b><small>согласует исполнение</small></div></div>',
      "mechanisms":
        '<div class="scheme-flow"><div class="scheme-node"><b>Вход</b><small>движение или усилие</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Механизм</b><small>передаёт или изменяет</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Выход</b><small>нужное движение</small></div></div><div class="scheme-caption">Механизм не создаёт энергию, а меняет способ передачи движения и усилия.</div>',
      "flowchart-logic":
        '<div class="scheme-flow"><div class="scheme-node"><b>Начало</b><small>овал</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Действие</b><small>прямоугольник</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Условие?</b><small>ромб · да / нет</small></div></div><div class="scheme-caption">Стрелки показывают порядок выполнения и переход между ветвями алгоритма.</div>',
      "project-stages":
        '<div class="scheme-steps"><div><span>1</span><b>Проблема и цель</b></div><div><span>2</span><b>Задачи и требования</b></div><div><span>3</span><b>План и модель</b></div><div><span>4</span><b>Создание и проверка</b></div><div><span>5</span><b>Улучшение и защита</b></div></div>',
      "fitness-self-check":
        '<div class="scheme-columns scheme-columns-3"><div class="scheme-panel scheme-panel-blue"><b>До занятия</b><strong>Готовность</strong><small>самочувствие, сон, настроение</small></div><div class="scheme-panel scheme-panel-lilac"><b>Во время</b><strong>Контроль</strong><small>дыхание, техника, ощущение нагрузки</small></div><div class="scheme-panel scheme-panel-peach"><b>После</b><strong>Восстановление</strong><small>усталость и изменения состояния</small></div></div>',
      "training-recovery":
        '<div class="scheme-flow"><div class="scheme-node"><b>План</b><small>цель и посильная нагрузка</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Занятие</b><small>разминка и основная часть</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Отдых</b><small>сон и восстановление</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Оценка</b><small>самочувствие и коррекция</small></div></div>',
      "english-family-map":
        "<div class=\"scheme-columns\"><div class=\"scheme-panel scheme-panel-blue\"><b>Family</b><strong>parents · cousin · aunt</strong><small>Кто входит в семью</small></div><div class=\"scheme-panel scheme-panel-lilac\"><b>Appearance</b><strong>tall · curly hair</strong><small>Как выглядит человек</small></div><div class=\"scheme-panel scheme-panel-peach\"><b>Possession</b><strong>Anna’s brother</strong><small>Кому что принадлежит</small></div></div>",
      "english-personal-map":
        "<div class=\"scheme-grid\"><div class=\"scheme-tile\"><b>Who?</b><small>имя</small></div><div class=\"scheme-tile\"><b>How old?</b><small>возраст</small></div><div class=\"scheme-tile\"><b>Where from?</b><small>страна</small></div><div class=\"scheme-tile\"><b>Whose?</b><small>принадлежность</small></div><div class=\"scheme-tile\"><b>To be</b><small>am · is · are</small></div></div>",
      "english-country-map":
        "<div class=\"scheme-flow\"><div class=\"scheme-node\"><b>Country</b><small>страна</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node scheme-node-accent\"><b>Capital</b><small>столица</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>Language</b><small>язык</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>Location</b><small>где находится</small></div></div>",
      "english-celebration-map":
        "<div class=\"scheme-columns\"><div class=\"scheme-panel scheme-panel-blue\"><b>Every year</b><strong>Present Simple</strong><small>повторяющаяся традиция</small></div><div class=\"scheme-panel scheme-panel-peach\"><b>Right now</b><strong>Present Continuous</strong><small>подготовка в процессе</small></div></div>",
      "english-home-map":
        "<div class=\"scheme-columns\"><div class=\"scheme-panel scheme-panel-blue\"><b>There is</b><strong>one / uncountable</strong><small>There is a desk</small></div><div class=\"scheme-panel scheme-panel-lilac\"><b>There are</b><strong>plural</strong><small>There are two chairs</small></div></div><div class=\"scheme-caption\">Затем добавь предлог места: next to, between, opposite.</div>",
      "english-directions-map":
        "<div class=\"scheme-steps\"><div><span>1</span><b>Start point</b><small>откуда идём</small></div><div><span>2</span><b>Landmark</b><small>ориентир</small></div><div><span>3</span><b>Direction</b><small>turn left / right</small></div><div><span>4</span><b>Destination</b><small>куда прийти</small></div></div>",
      "english-road-map":
        "<div class=\"scheme-columns scheme-columns-3\"><div class=\"scheme-panel scheme-panel-blue\"><b>Must</b><strong>обязан</strong><small>Wear a helmet</small></div><div class=\"scheme-panel scheme-panel-peach\"><b>Mustn’t</b><strong>запрещено</strong><small>Don’t run</small></div><div class=\"scheme-panel scheme-panel-lilac\"><b>Imperative</b><strong>инструкция</strong><small>Stop! Look!</small></div></div>",
      "english-transport-map":
        "<div class=\"scheme-grid\"><div class=\"scheme-tile\"><b>by bus</b><small>транспорт</small></div><div class=\"scheme-tile\"><b>by train</b><small>транспорт</small></div><div class=\"scheme-tile\"><b>by car</b><small>транспорт</small></div><div class=\"scheme-tile\"><b>on foot</b><small>пешком</small></div><div class=\"scheme-tile\"><b>leaves</b><small>расписание</small></div></div>",
      "english-comparison-map":
        "<div class=\"scheme-flow\"><div class=\"scheme-node\"><b>fast</b><small>обычная форма</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node scheme-node-accent\"><b>faster than</b><small>сравнение двух</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>the fastest</b><small>самый быстрый</small></div></div>",
      "english-routine-map":
        "<div class=\"scheme-steps\"><div><span>1</span><b>Get up</b></div><div><span>2</span><b>Have breakfast</b></div><div><span>3</span><b>Go to school</b></div><div><span>4</span><b>Do homework</b></div><div><span>5</span><b>Go to bed</b></div></div>",
      "english-suggestion-map":
        "<div class=\"scheme-grid\"><div class=\"scheme-tile\"><b>Let’s</b><small>+ verb</small></div><div class=\"scheme-tile\"><b>Shall we</b><small>+ verb?</small></div><div class=\"scheme-tile\"><b>Why don’t we</b><small>+ verb?</small></div><div class=\"scheme-tile\"><b>How about</b><small>+ -ing?</small></div><div class=\"scheme-tile\"><b>What about</b><small>+ -ing?</small></div></div>",
      "english-day-map":
        "<div class=\"scheme-flow\"><div class=\"scheme-node\"><b>First</b><small>начало</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node scheme-node-accent\"><b>Then</b><small>события</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>After that</b><small>продолжение</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>Finally</b><small>завершение</small></div></div>",
      "english-festive-map":
        "<div class=\"scheme-columns\"><div class=\"scheme-panel scheme-panel-blue\"><b>Habit / tradition</b><strong>Present Simple</strong><small>We celebrate every year</small></div><div class=\"scheme-panel scheme-panel-peach\"><b>Happening now</b><strong>Present Continuous</strong><small>We are preparing now</small></div></div>",
      "english-invitation-map":
        "<div class=\"scheme-flow\"><div class=\"scheme-node\"><b>Invitation</b><small>Would you like to…?</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node scheme-node-accent\"><b>Accept</b><small>I’d love to!</small></div><span class=\"scheme-arrow\">or</span><div class=\"scheme-node\"><b>Decline</b><small>I’m sorry, but…</small></div></div>",
      "english-special-days-map":
        "<div class=\"scheme-grid\"><div class=\"scheme-tile\"><b>every year</b><small>обычай</small></div><div class=\"scheme-tile\"><b>last year</b><small>прошлое</small></div><div class=\"scheme-tile\"><b>date</b><small>порядковое число</small></div><div class=\"scheme-tile\"><b>tradition</b><small>обычай</small></div><div class=\"scheme-tile\"><b>event</b><small>событие</small></div></div>",
      "english-hobby-map":
        "<div class=\"scheme-flow\"><div class=\"scheme-node\"><b>Hobby</b><small>reading / drawing</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node scheme-node-accent\"><b>Enjoy + -ing</b><small>I enjoy reading</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>Reason</b><small>because…</small></div></div>",
      "english-sport-map":
        "<div class=\"scheme-grid\"><div class=\"scheme-tile\"><b>play</b><small>football / chess</small></div><div class=\"scheme-tile\"><b>do</b><small>gymnastics / yoga</small></div><div class=\"scheme-tile\"><b>go</b><small>swimming / cycling</small></div><div class=\"scheme-tile\"><b>can</b><small>умею</small></div><div class=\"scheme-tile\"><b>can’t</b><small>не умею</small></div></div>",
      "english-leisure-map":
        "<div class=\"scheme-flow\"><div class=\"scheme-node\"><b>Always</b><small>всегда</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node scheme-node-accent\"><b>Usually / often</b><small>обычно / часто</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>Sometimes</b><small>иногда</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>Never</b><small>никогда</small></div></div>",
      "english-past-map":
        "<div class=\"scheme-flow\"><div class=\"scheme-node\"><b>Past marker</b><small>yesterday / ago</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node scheme-node-accent\"><b>Past form</b><small>worked / went</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>Completed event</b><small>событие завершено</small></div></div>",
      "english-halloween-map":
        "<div class=\"scheme-columns\"><div class=\"scheme-panel scheme-panel-blue\"><b>Statement</b><strong>They dressed up.</strong><small>V2 / -ed</small></div><div class=\"scheme-panel scheme-panel-peach\"><b>Question</b><strong>Did they dress up?</strong><small>did + base verb</small></div><div class=\"scheme-panel scheme-panel-lilac\"><b>Negative</b><strong>They didn’t dress.</strong><small>didn’t + base verb</small></div></div>",
      "english-biography-map":
        "<div class=\"scheme-steps\"><div><span>1</span><b>Born</b><small>date and place</small></div><div><span>2</span><b>Early life</b><small>background</small></div><div><span>3</span><b>Achievement</b><small>important event</small></div><div><span>4</span><b>Importance</b><small>why remembered</small></div></div>",
      "english-rules-map":
        "<div class=\"scheme-columns scheme-columns-3\"><div class=\"scheme-panel scheme-panel-blue\"><b>Must / have to</b><strong>обязан</strong><small>необходимость</small></div><div class=\"scheme-panel scheme-panel-peach\"><b>Mustn’t</b><strong>запрещено</strong><small>нельзя</small></div><div class=\"scheme-panel scheme-panel-lilac\"><b>Don’t have to</b><strong>не обязательно</strong><small>нет необходимости</small></div></div>",
      "english-shall-map":
        "<div class=\"scheme-flow\"><div class=\"scheme-node\"><b>Shall we…?</b><small>предложение</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node scheme-node-accent\"><b>That’s a good idea!</b><small>согласие</small></div><span class=\"scheme-arrow\">or</span><div class=\"scheme-node\"><b>How about…?</b><small>альтернатива</small></div></div>",
      "english-imperative-map":
        "<div class=\"scheme-columns\"><div class=\"scheme-panel scheme-panel-blue\"><b>Positive</b><strong>Keep the door closed.</strong><small>verb first</small></div><div class=\"scheme-panel scheme-panel-peach\"><b>Negative</b><strong>Don’t touch.</strong><small>don’t + verb</small></div></div>",
      "english-food-map":
        "<div class=\"scheme-columns\"><div class=\"scheme-panel scheme-panel-blue\"><b>Countable</b><strong>apples / eggs</strong><small>many, a few</small></div><div class=\"scheme-panel scheme-panel-lilac\"><b>Uncountable</b><strong>bread / milk</strong><small>much, a little</small></div></div>",
      "english-menu-map":
        "<div class=\"scheme-grid\"><div class=\"scheme-tile\"><b>How many?</b><small>countable plural</small></div><div class=\"scheme-tile\"><b>How much?</b><small>uncountable / price</small></div><div class=\"scheme-tile\"><b>some</b><small>often affirmative</small></div><div class=\"scheme-tile\"><b>any</b><small>questions / negatives</small></div><div class=\"scheme-tile\"><b>I’d like</b><small>polite order</small></div></div>",
      "english-recipe-map":
        "<div class=\"scheme-steps\"><div><span>1</span><b>Ingredients</b><small>what you need</small></div><div><span>2</span><b>First</b><small>prepare</small></div><div><span>3</span><b>Next / then</b><small>cook and mix</small></div><div><span>4</span><b>Finally</b><small>serve</small></div></div>",
      "english-future-map":
        "<div class=\"scheme-columns\"><div class=\"scheme-panel scheme-panel-blue\"><b>Be going to</b><strong>planned intention</strong><small>решение принято заранее</small></div><div class=\"scheme-panel scheme-panel-peach\"><b>Will</b><strong>spontaneous decision</strong><small>обещание / мнение</small></div></div>",
      "english-weather-map":
        "<div class=\"scheme-flow\"><div class=\"scheme-node\"><b>Weather words</b><small>sunny · windy · cloudy</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node scheme-node-accent\"><b>It is…</b><small>сейчас</small></div><span class=\"scheme-arrow\">→</span><div class=\"scheme-node\"><b>Going to</b><small>прогноз по признакам</small></div></div>",
      "english-weekend-map":
        "<div class=\"scheme-steps\"><div><span>1</span><b>Greeting</b></div><div><span>2</span><b>Arrangement</b><small>Present Continuous</small></div><div><span>3</span><b>Intention</b><small>going to</small></div><div><span>4</span><b>Question and sign-off</b></div></div>",
      "study-map":
        '<div class="scheme-flow"><div class="scheme-node"><b>Понятие</b><small>что изучаем</small></div><span class="scheme-arrow">→</span><div class="scheme-node scheme-node-accent"><b>Признаки</b><small>как распознать</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Пример</b><small>как работает</small></div><span class="scheme-arrow">→</span><div class="scheme-node"><b>Вывод</b><small>что запомнить</small></div></div>',
      "study-steps":
        '<div class="scheme-steps"><div><span>1</span><b>Прочитай условие и выдели главное</b></div><div><span>2</span><b>Определи понятие или правило</b></div><div><span>3</span><b>Примени его к примеру</b></div><div><span>4</span><b>Проверь результат и объясни вывод</b></div></div>'
    };
    return key&&diagrams[key]?'<figure class="original-scheme"><figcaption>СХЕМА ДЛЯ ЗАПОМИНАНИЯ</figcaption>'+diagrams[key]+'</figure>':'';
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
      ?'<button class="btn" data-open-theory="'+esc(next.id)+'">Следующий материал →</button>'
      :'<button class="btn soft" data-back-theory="1">Все материалы темы</button>';
    return '<div class="theory-article-head"><button class="back-link" data-back-theory="1">← Все материалы темы</button><div class="theory-article-meta"><span class="eyebrow">'+esc(kindLabels[kind]||kindLabels.theory)+'</span><span class="theory-article-counter">МАТЕРИАЛ '+(index+1)+' ИЗ '+total+'</span></div><h2>'+esc(article.title)+'</h2>'+(article.summary?'<p>'+esc(article.summary)+'</p>':'')+keyTerms+'</div>'+
      renderTheoryDiagram(article.diagram)+
      '<div class="theory-article-body">'+sections+example+takeaway+'</div>'+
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
      {id:"theory",title:"Теория и понятия",description:"Определения, основные идеи, устройство и связи между понятиями.",tag:"ТЕОРИЯ"},
      {id:"practice",title:"Алгоритмы и примеры",description:"Пошаговое применение знаний и разбор конкретных ситуаций.",tag:"ПРИМЕНЕНИЕ"},
      {id:"review",title:"Закрепление и самопроверка",description:"Типичные ошибки, способы запоминания и проверка понимания.",tag:"ЗАКРЕПЛЕНИЕ"}
    ];
    const card=function(article,index,tag){
      return '<button class="theory-library-card" data-open-theory="'+esc(article.id)+'"><span class="theory-library-number">'+String(index+1).padStart(2,"0")+'</span><span class="theory-library-copy"><span class="theory-card-kind">'+tag+'</span><strong>'+esc(article.title)+'</strong><small>'+esc(article.summary||"")+'</small><em>Открыть материал <span>→</span></em></span></button>';
    };
    const body=groups.map(function(group){
      const items=articles.filter(function(article){return classify(article)===group.id;});
      if(!items.length)return "";
      return '<section class="theory-group"><div class="theory-group-head"><div><h3>'+group.title+'</h3><p>'+group.description+'</p></div><span class="theory-group-count">'+items.length+' материалов</span></div><div class="theory-library-grid">'+items.map(function(article,index){return card(article,index,group.tag);}).join("")+'</div></section>';
    }).join("");
    return '<section class="theory-library-intro"><div><div class="eyebrow">'+esc(subject.name)+' · ТЕОРЕТИЧЕСКИЙ РАЗДЕЛ</div><h2>Материалы темы</h2><p>Сначала разберись в понятиях, затем посмотри алгоритмы и примеры, а после закрепи материал и проверь себя.</p><div class="theory-library-meta"><strong>'+articles.length+' учебных материалов</strong><span>Все доступны сразу</span></div></div><div class="theory-library-mark">Aa</div></section>'+body;
  }
  function setPage(page) {
    state.page=page;
    document.getElementById("sidebar").classList.remove("open");
    render();
  }
  function chooseGrade(grade) {
    state.grade=grade;
    state.subjectId=null;
    state.page="home";
    save();
    render();
  }
  function chooseSubject(id) {
    state.subjectId=id;
    state.unitIndex=0;
    state.topicIndex=0;
    state.page="subject";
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
    const cover=book.cover ? '<img src="'+esc(book.cover)+'" alt="'+title+'" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">' : '';
    const hidden=book.cover ? ' hidden' : '';
    return '<div class="book-cover '+(small?'book-cover-small':'')+' '+(!book.cover?'fallback-only':'')+'">'+cover+
      '<div class="cover-fallback"'+hidden+'><span>З</span><b>'+title+'</b><small>'+esc(book.publisher)+'</small></div></div>';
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
    if(subjectId==="english"&&bookId==="english-advanced"){
      notify("Для углублённой линии «Звёздный английский» ещё готовится отдельный курс. Сейчас доступен базовый Spotlight 6.");
      return;
    }
    state.selectedBooks[subjectId]=bookId;
    save();
    render();
    notify("Учебник выбран для этого курса.");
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
    return '<article class="library-card">'+bookCover(book,false)+'<div class="library-info">'+badge+'<h3>'+esc(book.title)+'</h3><p>'+esc(book.authors)+'</p><small>'+esc(book.publisher)+' · '+esc(book.year)+'</small><div class="book-meta-row"><span>ISBN: '+esc(book.isbn||"не указан")+'</span></div><div class="book-status">'+esc(book.fpu)+'</div><div class="book-meta-row"><strong>'+esc(curriculum.label)+'</strong>'+(curriculum.count?' · '+curriculum.count+' тем в карте':'')+'</div>'+(book.cover?'':'<div class="book-meta-row">Обложка уточняется</div>')+'<a class="text-link" href="'+esc(book.source)+'" target="_blank" rel="noopener noreferrer">Карточка источника ↗</a>'+action+'</div></article>';
  }
  function gradeGrid() {
    let html='<div class="grade-grid">';
    [6,7,8,9].forEach(function(g){
      html+='<button class="grade-card '+(state.grade===g?'selected':'')+'" data-grade="'+g+'"><span class="grade-arrow">↗</span><div class="grade-number">'+g+'</div><div class="grade-label">класс</div></button>';
    });
    return html+'</div>';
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
    return '<div class="page-heading"><div><div class="eyebrow">6 КЛАСС · ЗНАРИУМ</div><h1>'+esc(title)+'</h1><p class="subtitle">'+esc(subtitle)+'</p></div>'+(badge?'<span class="pill">'+esc(badge)+'</span>':'')+'</div>';
  }
  function homePage() {
    if (state.grade!==6) {
      return '<section class="hero"><div class="hero-copy"><div class="eyebrow">ЗНАРИУМ · ОБУЧЕНИЕ</div><h1>Начинаем с шестого класса.</h1><p>Курсы 7–9 классов будут подключаться после проверки учебников и программ. Каталог 6 класса уже доступен.</p><button class="btn light" data-grade="6">Открыть 6 класс →</button></div><div class="hero-art"><div class="hero-book">З</div></div></section>'+
      '<section class="section">'+gradeGrid()+'</section>';
    }
    return '<section class="hero"><div class="hero-copy"><div class="eyebrow">ТВОЯ УЧЕБНАЯ СРЕДА</div><h1>Учись с пониманием.<br>Проверяй себя.</h1><p>Учебный маршрут по основным темам 6 класса: учебники, отдельные теоретические материалы, наглядные схемы, практика и тесты.</p><button class="btn light" data-page="courses">Открыть предметы <span>→</span></button></div><div class="hero-art"><span class="hero-spark one">✦</span><div class="hero-book">З</div><span class="hero-spark two">✧</span></div></section>'+
      '<section class="section"><div class="section-head"><div><h2>Твой класс</h2><p>Сейчас доступен каталог 6 класса.</p></div><span class="pill">6–9 классы</span></div>'+gradeGrid()+'</section>'+
      '<section class="section"><div class="section-head"><div><h2>Прогресс обучения</h2><p>Результаты сохраняются на этом устройстве.</p></div><button class="text-link" data-page="progress">Подробно →</button></div>'+statsMarkup()+'</section>'+
      '<section class="section"><div class="section-head"><div><h2>Предметы 6 класса</h2><p>'+DATA.subjects.length+' учебных направлений · '+DATA.subjects.reduce(function(n,s){return n+s.units.reduce(function(m,u){return m+u.topics.length;},0);},0)+' тем с проверочными заданиями.</p></div><button class="text-link" data-page="courses">Весь каталог →</button></div><div class="subject-grid">'+DATA.subjects.map(subjectCard).join("")+'</div></section>'+
      '<section class="section notice"><strong>Основа курса:</strong> федеральная образовательная программа. Объяснения, примеры и тесты созданы для Знариума самостоятельно. Содержание может отличаться от порядка параграфов конкретного учебника.</section>';
  }
  function coursesPage() {
    return header("Предметы 6 класса","Открой предмет, выбери учебник и переходи к разделам и урокам.",DATA.subjects.length+" предметов")+
      '<div class="subject-grid">'+DATA.subjects.map(subjectCard).join("")+'</div>'+
      '<section class="section notice"><strong>Школьная программа:</strong> состав дополнительных предметов зависит от учебного плана. Каталог обязательных направлений не подменяется региональными и школьными курсами.</section>';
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
      '<section class="section notice"><strong>Важно:</strong> федеральный перечень включает региональные истории, родные и государственные языки республик, родную литературу и другие позиции. Их нельзя автоматически назначить всем ученикам России: нужно учитывать регион и учебный план конкретной школы. Обложки региональных книг, которые не удалось надёжно подтвердить, показаны как макет, а не подменены случайным изображением.</section>';
  }
    function subjectPage() {
    const s=currentSubject(); if(!s)return coursesPage();
    const b=activeBook(s);
    const units=s.units.map(function(u,ui){
      const count=u.topics.length;
      const done=u.topics.reduce(function(n,t,ti){return n+(topicIsDone(s.id,ui,ti)?1:0);},0);
      const percent=Math.round(done/Math.max(1,count)*100);
      return '<button class="unit-card" data-unit="'+ui+'"><span class="unit-number">'+String(ui+1).padStart(2,"0")+'</span><span class="unit-text"><strong>'+esc(u.title)+'</strong><small>'+count+' тем · '+done+' тестов сдано</small><span class="mini-progress"><i style="width:'+percent+'%"></i></span></span><span class="subject-arrow">›</span></button>';
    }).join("");
    return '<button class="back-link" data-page="courses">← Все предметы</button>'+
      header(s.name,s.description,s.units.length+" раздела")+
      '<div class="subject-book-panel">'+bookCover(b,false)+'<div class="book-panel-info"><div class="eyebrow">УЧЕБНИК ДЛЯ КУРСА</div><h2>'+esc(b.title)+'</h2><p>'+esc(b.authors)+'</p><p class="book-publisher">'+esc(b.publisher)+' · '+esc(b.year)+'</p><div class="book-status">'+esc(b.fpu)+'</div><p class="book-note">'+esc(b.note)+'</p><div class="button-row"><a class="btn outline" href="'+esc(b.source)+'" target="_blank" rel="noopener noreferrer">Источник издателя ↗</a><button class="btn" data-unit="0">Начать курс →</button></div></div></div>'+
      '<section class="section"><div class="section-head"><div><h2>Разделы курса</h2><p>В каждом разделе темы разложены на отдельные теоретические материалы, примеры, схемы и проверочные задания.</p></div></div><div class="unit-list">'+units+'</div></section>';
  }
    function unitPage() {
    const s=currentSubject(),u=currentUnit(); if(!s||!u)return coursesPage();
    const rows=u.topics.map(function(t,ti){
      const done=topicIsDone(s.id,state.unitIndex,ti);
      const materials=getTheoryArticles(s,state.unitIndex,ti,t).length;
      return '<button class="topic-card" data-topic="'+ti+'"><span class="topic-status '+(done?'done':'')+'">'+(done?'✓':String(ti+1).padStart(2,"0"))+'</span><span class="topic-card-body"><strong>'+esc(t.title)+'</strong><small>'+materials+' теоретических материалов · '+t.questions.length+' вопросов · '+(done?'тест сдан':'тест не сдан')+'</small></span><span class="subject-arrow">›</span></button>';
    }).join("");
    const allQuestions=u.topics.reduce(function(n,t){return n+t.questions.length;},0);
    const allMaterials=u.topics.reduce(function(n,t,ti){return n+getTheoryArticles(s,state.unitIndex,ti,t).length;},0);
    return '<button class="back-link" data-page="subject">← '+esc(s.name)+'</button>'+
      header(u.title,"Раздел курса · "+s.name,u.topics.length+" тем")+
      '<div class="unit-intro"><div><strong>Содержание раздела</strong><p>'+u.topics.length+' тем, '+allMaterials+' отдельных теоретических материалов, доступных без отметок о прочтении.</p></div><button class="btn" data-unit-test="1">Итоговый тест · '+allQuestions+' вопросов</button></div>'+
      '<div class="topic-list-large">'+rows+'</div>';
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
      "physical-education":{
        title:"Практика двигательного навыка",
        prompt:"Отработай безопасный двигательный навык, связанный с темой «"+title+"». Выбирай умеренную нагрузку и не выполняй упражнения через боль.",
        steps:["Сначала подготовься: проверь свободное пространство, одежду и обувь, выполни спокойную разминку.","Отработай технику движения в медленном темпе, сосредоточившись на положении корпуса и точности.","Запиши три наблюдения: что получилось, что нужно исправить и какое правило безопасности важно соблюдать."],
        checks:["Перед основной частью выполнена разминка.","Техника описана конкретно, без спешки и опасных усложнений.","Указано правило безопасности; упражнение прекращается при боли или плохом самочувствии."]
      }
    };
    const fallback=plans[subject.id]||{
      title:"Практическое задание",
      prompt:"Примени знания из темы «"+title+"» в небольшой самостоятельной работе.",
      steps:["Выдели главное понятие или правило темы.","Приведи собственный пример и объясни его.","Сделай вывод и проверь, что он опирается на изученный материал."],
      checks:["Понятия употреблены правильно.","Пример относится к теме и объяснён.","Вывод подтверждается рассуждением."]
    };
    return fallback;
  }
  function renderPracticeArticle(article) {
    const sections=(article.sections||[]).map(function(section){
      const paragraphs=(section.paragraphs||[]).filter(Boolean).map(function(p){return "<p>"+esc(p)+"</p>";}).join("");
      const bullets=Array.isArray(section.bullets)&&section.bullets.length
        ?"<ul>"+section.bullets.map(function(item){return "<li>"+esc(item)+"</li>";}).join("")+"</ul>":"";
      const callout=section.callout?"<div class=\\"practice-note\\"><strong>Важно</strong><p>"+esc(section.callout)+"</p></div>":"";
      return "<section><h4>"+esc(section.title||article.title)+"</h4>"+paragraphs+bullets+callout+"</section>";
    }).join("");
    return "<article class=\\"practice-resource\\"><div class=\\"eyebrow\\">"+(article.kind==="review"?"ЗАКРЕПЛЕНИЕ":"ПРАКТИЧЕСКИЙ РАЗБОР")+"</div><h3>"+esc(article.title)+"</h3>"+(article.summary?"<p class=\\"practice-resource-summary\\">"+esc(article.summary)+"</p>":"")+sections+(article.takeaway?"<div class=\\"practice-note\\"><strong>Главное</strong><p>"+esc(article.takeaway)+"</p></div>":"")+"</article>";
  }
  function renderPracticeTab(subject,topic,articles) {
    const assignment=practiceAssignmentFor(subject,topic);
    const practiceArticles=articles.filter(function(a){
      return (a.kind==="practice"||a.kind==="review")&&!String(a.id||"").startsWith("topic-example-");
    });
    const questions=(topic.questions||[]).map(function(q,i){
      return "<article class=\\"practice-task practice-question\\">"+
        "<span class=\\"question-number\\">ТРЕНИРОВКА "+(i+1)+"</span>"+
        "<h3>"+esc(q.q)+"</h3>"+
        "<div class=\\"practice-options\\">"+q.options.map(function(option,oi){
          return "<label class=\\"practice-option\\"><input type=\\"radio\\" name=\\"practice-q-"+i+"\\" value=\\""+oi+"\\"><span>"+esc(option)+"</span></label>";
        }).join("")+"</div>"+
        "<div class=\\"practice-question-actions\\"><button class=\\"btn soft small\\" data-practice-check=\\""+i+"\\">Проверить ответ</button></div>"+
        "<div class=\\"practice-feedback\\" data-practice-feedback=\\""+i+"\\" hidden aria-live=\\"polite\\"></div>"+
      "</article>";
    }).join("");
    const articleMarkup=practiceArticles.length
      ?"<section class=\\"practice-library\\"><div class=\\"section-head\\"><div><h2>Практические разборы по теме</h2><p>Дополнительные алгоритмы, разборы ошибок и способы применения материала.</p></div><span class=\\"pill\\">"+practiceArticles.length+" материалов</span></div>"+practiceArticles.map(renderPracticeArticle).join("")+"</section>"
      :"";
    return "<section class=\\"practice-lead\\"><div class=\\"eyebrow\\">ПРАКТИКА · "+esc(subject.name.toUpperCase())+"</div><h2>Примени знания, а не просто перечитай правило</h2><p>Сначала посмотри разбор, затем выполни самостоятельное задание и проверь себя на вопросах. Ответы сопровождаются объяснением.</p></section>"+
      "<article class=\\"practice-example\\"><div class=\\"eyebrow\\">РАЗОБРАННЫЙ ПРИМЕР</div><h3>"+esc(topic.title)+"</h3><p>"+esc(topic.example||"Вернись к теории и выпиши пример, в котором применяется основное правило темы.")+"</p><div class=\\"practice-note\\"><strong>Как разбирать пример</strong><p>Найди правило или понятие, объясни каждый шаг и проверь, почему полученный результат верен.</p></div></article>"+
      "<article class=\\"practice-application\\"><div class=\\"eyebrow\\">САМОСТОЯТЕЛЬНАЯ РАБОТА</div><h3>"+esc(assignment.title)+"</h3><p>"+esc(assignment.prompt)+"</p><ol>"+assignment.steps.map(function(step){return "<li>"+esc(step)+"</li>";}).join("")+"</ol><details class=\\"practice-checklist\\"><summary>Критерии самопроверки</summary><ul>"+assignment.checks.map(function(item){return "<li>"+esc(item)+"</li>";}).join("")+"</ul></details></article>"+
      "<section class=\\"practice-tasks\\"><div class=\\"section-head\\"><div><h2>Короткая тренировка</h2><p>Выбери ответ и получи мгновенную проверку с пояснением.</p></div><span class=\\"pill\\">"+questions.length+" задания</span></div>"+questions+"</section>"+
      articleMarkup+
      "<div class=\\"reading-finish\\"><div><strong>Готов к итоговой проверке?</strong><p>В тесте вопросы перемешиваются, а результат сохраняется в прогрессе.</p></div><button class=\\"btn\\" data-lesson-tab=\\"test\\">Перейти к тесту →</button></div>";
  }

    function lessonPage() {
    const s=currentSubject(),u=currentUnit(),t=currentTopic(); if(!s||!u||!t)return coursesPage();
    const done=topicIsDone(s.id,state.unitIndex,state.topicIndex);
    const articles=getTheoryArticles(s,state.unitIndex,state.topicIndex,t);
    const selected=state.selectedTheoryArticle?articles.find(function(item){return item.id===state.selectedTheoryArticle;}):null;
    const selectedIndex=selected?articles.indexOf(selected):0;
    const tab=state.lessonTab||"theory";
    let content="";
    if(tab==="theory") {
      content=selected?renderTheoryArticle(selected,selectedIndex,articles.length,s,state.unitIndex,state.topicIndex,articles):renderTheoryLibrary(articles,s,state.unitIndex,state.topicIndex);
    } else if(tab==="practice") {
      content=renderPracticeTab(s,t,articles);
    } else {
      content='<section class="test-intro"><div class="test-icon">✓</div><div><div class="eyebrow">ИТОГ ПО ТЕМЕ</div><h2>Проверь, насколько хорошо ты понял материал</h2><p>Вопросы перемешиваются при каждой попытке. После проверки увидишь баллы, правильные ответы и пояснения. Для зачёта нужно набрать не менее 60%.</p></div></section>'+
        '<div class="test-specs"><div><strong>'+t.questions.length+'</strong><small>вопросов</small></div><div><strong>60%</strong><small>порог зачёта</small></div><div><strong>Новый</strong><small>порядок заданий</small></div></div>'+
        '<button class="btn test-start" data-topic-test="1">Начать тест по теме →</button>'+
        '<p class="test-separation">Теоретические материалы, практика и результат теста существуют отдельно. К объяснениям можно вернуться в любой момент.</p>';
    }
    return '<button class="back-link" data-page="unit">← '+esc(u.title)+'</button>'+
      '<div class="lesson-topline"><span class="pill">'+esc(s.name)+'</span><span class="lesson-count">Тема '+(state.topicIndex+1)+' из '+u.topics.length+'</span></div>'+
      '<h1 class="lesson-title">'+esc(t.title)+'</h1>'+
      '<div class="lesson-overview"><div class="overview-item"><span>Теоретических материалов</span><strong>'+articles.length+'</strong></div><div class="overview-item"><span>Тест</span><strong>'+(done?'Сдан ✓':'Не сдан')+'</strong></div></div>'+
      '<nav class="lesson-tabs"><button class="lesson-tab '+(tab==="theory"?"active":"")+'" data-lesson-tab="theory">Теория</button><button class="lesson-tab '+(tab==="practice"?"active":"")+'" data-lesson-tab="practice">Практика</button><button class="lesson-tab '+(tab==="test"?"active":"")+'" data-lesson-tab="test">Тест '+(done?'<span class="tab-check">✓</span>':'')+'</button></nav>'+
      '<div class="lesson-content">'+content+'</div>'+
      '<div class="lesson-bottom-nav"><button class="btn outline" data-prev-topic="1" '+(state.topicIndex===0?'disabled':'')+'>← Предыдущая тема</button><button class="btn soft" data-page="unit">К списку тем</button><button class="btn outline" data-next-topic="1" '+(state.topicIndex===u.topics.length-1?'disabled':'')+'>Следующая тема →</button></div>';
  }
  function startTopicTest() {
    const s=currentSubject(),t=currentTopic();
    if(!s||!t)return;
    state.quiz={kind:"topic",subjectId:s.id,unitIndex:state.unitIndex,topicIndex:state.topicIndex,title:t.title,questions:makeQuizVariant(t.questions),saved:false};
    state.answers={};state.lessonTab="test";state.page="quiz";render();
  }
  function startUnitTest() {
    const s=currentSubject(),u=currentUnit();
    if(!s||!u)return;
    const all=[];
    u.topics.forEach(function(t,ti){
      t.questions.forEach(function(q,qi){
        all.push({q:q.q,options:q.options,answer:q.answer,why:q.why,topicIndex:ti,questionIndex:qi});
      });
    });
    state.quiz={kind:"unit",subjectId:s.id,unitIndex:state.unitIndex,topicIndex:null,title:u.title,questions:makeQuizVariant(all),saved:false};
    state.answers={};state.page="quiz";render();
  }
  function quizPage() {
    const quiz=state.quiz;if(!quiz)return coursesPage();
    const s=subjectById(quiz.subjectId);
    let html='<button class="back-link" data-page="'+(quiz.kind==="topic"?"lesson":"unit")+'">← Вернуться к материалу</button>'+
      '<div class="quiz-header"><div><div class="eyebrow">ПРОВЕРОЧНАЯ РАБОТА</div><h1>'+esc(quiz.title)+'</h1><p class="subtitle">'+(quiz.kind==="topic"?"Тест по одной теме":"Итоговая проверка раздела · "+esc(s.name))+'</p></div><span class="pill">'+quiz.questions.length+' вопросов</span></div>';
    if(quiz.saved) {
      const good=quiz.questions.reduce(function(n,q,i){return n+(state.answers[i]===q.answer?1:0);},0);
      const percent=Math.round(good/quiz.questions.length*100);
      html+='<div class="result-banner '+(percent>=60?'passed':'retry')+'"><div class="result-score">'+percent+'%</div><div><strong>'+(percent>=60?'Проверка пройдена':'Нужно повторить материал')+'</strong><p>'+good+' из '+quiz.questions.length+' правильных ответов. '+(percent>=60?'Результат сохранён в прогрессе.':'Вернись к уроку и попробуй ещё раз.')+'</p></div></div>';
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
    else html+='<div class="quiz-footer"><span>Ответы проверены. Результат сохранён.</span><div class="button-row"><button class="btn outline" data-retake-quiz="1">Новый вариант ↻</button><button class="btn" data-page="'+(quiz.kind==="topic"?"lesson":"unit")+'">Вернуться к материалу →</button></div></div>';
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
      if(percent>=60) {
        if(quiz.kind==="topic") {
          const key=topicKey(quiz.subjectId,quiz.unitIndex,quiz.topicIndex);
          if(state.progress.completed.indexOf(key)<0)state.progress.completed.push(key);
        } else {
          const subj=subjectById(quiz.subjectId),unit=subj.units[quiz.unitIndex];
          unit.topics.forEach(function(t,ti){
            const key=topicKey(quiz.subjectId,quiz.unitIndex,ti);
            if(state.progress.completed.indexOf(key)<0)state.progress.completed.push(key);
          });
        }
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
    const pages={home:homePage,courses:coursesPage,library:libraryPage,progress:progressPage,subject:subjectPage,unit:unitPage,lesson:lessonPage,quiz:quizPage};
    const titles={home:"Твоя учебная среда",courses:"Предметы 6 класса",library:"Библиотека учебников",progress:"Мой прогресс",subject:currentSubject()?currentSubject().name:"Курс",unit:currentUnit()?currentUnit().title:"Раздел",lesson:currentTopic()?currentTopic().title:"Тема",quiz:"Проверочная работа"};
    breadcrumb.textContent=titles[state.page]||titles.home;
    root.innerHTML=(pages[state.page]||homePage)();
    document.querySelectorAll(".nav-item").forEach(function(btn){
      const active=state.page==="home"?"home":(["subject","unit","lesson","quiz"].indexOf(state.page)>=0?"courses":state.page);
      btn.classList.toggle("active",btn.dataset.page===active);
    });
  }
  root.addEventListener("click",function(event){
    const practiceCheck=event.target.closest("[data-practice-check]");
    if(practiceCheck){
      const index=Number(practiceCheck.dataset.practiceCheck);
      const topic=currentTopic();
      const question=topic&&topic.questions?topic.questions[index]:null;
      const selected=root.querySelector('input[name="practice-q-'+index+'"]:checked');
      const feedback=root.querySelector('[data-practice-feedback="'+index+'"]');
      if(!question||!feedback)return;
      if(!selected){notify("Сначала выбери один ответ.");return;}
      const isCorrect=Number(selected.value)===question.answer;
      feedback.className="practice-feedback "+(isCorrect?"is-correct":"is-incorrect");
      feedback.innerHTML="<strong>"+(isCorrect?"Верно!":"Пока неверно. Правильный ответ: "+esc(question.options[question.answer])+".")+"</strong><p>"+esc(question.why||"Перечитай объяснение и попробуй ещё раз.")+"</p>";
      feedback.hidden=false;
      return;
    }
    const bookChoice=event.target.closest("[data-book-choice]");
    if(bookChoice){const parts=bookChoice.dataset.bookChoice.split("::");chooseBook(parts[0],parts[1]);return;}
    const lessonTab=event.target.closest("[data-lesson-tab]");
    if(lessonTab){state.lessonTab=lessonTab.dataset.lessonTab;render();return;}
    const theoryCard=event.target.closest("[data-open-theory]");
    if(theoryCard){state.selectedTheoryArticle=theoryCard.dataset.openTheory;state.lessonTab="theory";render();return;}
    if(event.target.closest("[data-back-theory]")){state.selectedTheoryArticle=null;render();return;}
    if(event.target.closest("[data-prev-topic]")){if(state.topicIndex>0){state.topicIndex--;state.lessonTab="theory";state.selectedTheoryArticle=null;render();}return;}
    if(event.target.closest("[data-next-topic]")){const u=currentUnit();if(u&&state.topicIndex<u.topics.length-1){state.topicIndex++;state.lessonTab="theory";state.selectedTheoryArticle=null;render();}return;}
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
    if(event.target.closest("[data-topic-test]")){startTopicTest();return;}
    if(event.target.closest("[data-unit-test]")){startUnitTest();return;}
    if(event.target.closest("[data-retake-quiz]")){if(state.quiz){state.quiz.saved=false;state.quiz.savedCounted=false;state.quiz.questions=makeQuizVariant(state.quiz.questions);state.answers={};render();}return;}
    if(event.target.closest("#submitQuiz")){submitQuiz();return;}
  });
  root.addEventListener("change",function(event){
    const input=event.target;
    if(input.matches("input[type=radio][data-q]"))state.answers[Number(input.dataset.q)]=Number(input.value);
  });
  document.querySelectorAll(".nav-item").forEach(function(btn){btn.addEventListener("click",function(){setPage(btn.dataset.page);});});
  document.querySelector(".brand").addEventListener("click",function(event){event.preventDefault();setPage("home");});
  document.getElementById("mobileMenu").addEventListener("click",function(){document.getElementById("sidebar").classList.toggle("open");});
  document.getElementById("profileButton").addEventListener("click",function(){notify("Профиль и синхронизация будут подключены отдельным этапом.");});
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
  save();
  render();
})();
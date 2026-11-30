/* Знариум — приложение для учебного курса 6 класса. */
(function () {
  "use strict";
  const DATA = window.ZNARIUM_GRADE6;
  if (!DATA || !Array.isArray(DATA.subjects)) {
    document.getElementById("app").innerHTML = '<div class="empty-state"><h3>Не удалось загрузить каталог 6 класса</h3><p>Проверьте, что grade6-data.js подключён перед app.js.</p></div>';
    return;
  }
  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem("znarium_progress") || "{}");
      return {
        completedTopics: Number(raw.completedTopics) || 0,
        testsPassed: Number(raw.testsPassed) || 0,
        minutes: Number(raw.minutes) || 0,
        completed: Array.isArray(raw.completed) ? raw.completed : [],
        readBlocks: raw.readBlocks && typeof raw.readBlocks === "object" ? raw.readBlocks : {},
        history: Array.isArray(raw.history) ? raw.history : []
      };
    } catch (e) {
      return {completedTopics:0,testsPassed:0,minutes:0,completed:[],readBlocks:{},history:[]};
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
    if(Array.isArray(topic.studyBlocks) && topic.studyBlocks.length) return topic.studyBlocks;
    const title=String(topic.title||"").toLocaleLowerCase("ru");
    const id=subject.id;
    let deep=[];
    let process=[];
    let errors=[];
    let tip="";
    if(id==="math") {
      if(title.includes("дроб")) {
        deep=[
          "Сначала выясни, что показывают числитель и знаменатель. Знаменатель отвечает на вопрос, на сколько равных частей разделили единицу, а числитель показывает, сколько таких частей взяли. Поэтому дроби можно сравнивать и преобразовывать только с пониманием размера доли, а не механически по цифрам.",
          "Если знаменатели одинаковые, размер долей одинаков, поэтому сравнивают числители. Если знаменатели разные, сначала приводят дроби к общему знаменателю. При сложении и вычитании складываются или вычитаются количества одинаковых долей, а не сами знаменатели.",
          "При умножении дробей числители перемножают между собой, знаменатели тоже. При делении на дробь заменяют деление умножением на обратную дробь. Сокращать удобно до умножения, если числитель одного множителя и знаменатель другого имеют общий делитель.",
          "Смешанное число состоит из целой части и правильной дроби. Чтобы перевести его в неправильную дробь, целую часть умножают на знаменатель и прибавляют числитель. Чтобы выделить целую часть из неправильной дроби, числитель делят на знаменатель."
        ];
        process=["Определи вид действия: сравнение, сложение, вычитание, умножение или деление.","При сложении и вычитании найди общий знаменатель; при умножении и делении проверь возможность сокращения.","Выполни действие и сократи результат, если это возможно.","Проверь разумность результата: сложение положительных дробей не должно давать число меньше каждого слагаемого, а умножение двух правильных дробей даёт число не больше каждого множителя."];
        errors=["Складывать знаменатели при сложении дробей.","Переворачивать первую дробь вместо второй при делении.","Забывать сократить ответ или неправильно сокращать только числитель.","Сравнивать дроби только по числителям, не учитывая размер долей."];
        tip="Представляй дробь как кусок одного и того же пирога. Чем больше знаменатель, тем мельче каждый кусок. Это сразу объясняет, почему 1/8 меньше 1/5.";
      } else if(title.includes("процент")) {
        deep=[
          "Один процент — это одна сотая часть целого: 1% = 1/100 = 0,01. Поэтому проценты можно переводить в десятичные дроби и обыкновенные дроби. Например, 25% — это 25/100, то есть 1/4.",
          "Чтобы найти процент от числа, переведи процент в дробь и умножь на исходное число. Чтобы узнать, сколько процентов одна величина составляет от другой, раздели первую величину на вторую и умножь результат на 100%.",
          "Если известна часть и процент, по которому эта часть получена, нужно восстановить целое: разделить часть на соответствующую десятичную дробь. Например, если 30 составляет 15% от числа, то целое равно 30 : 0,15.",
          "При увеличении величины на p% к первоначальным 100% добавляют p%. При уменьшении на p% от 100% отнимают p%. Повторные изменения на один и тот же процент не возвращают автоматически исходное число."
        ];
        process=["Запиши, что известно: целое, часть или процент.","Переведи процент в десятичную дробь: раздели число процентов на 100.","Выбери действие: умножение для нахождения части; деление для восстановления целого.","После вычисления проверь ответ оценкой: 10% — это примерно одна десятая, 50% — половина."];
        errors=["Путать процент от числа и процентное отношение двух чисел.","Делить на 100 дважды.","При восстановлении целого умножать часть на процент вместо деления.","Считать увеличение на 20% и последующее уменьшение на 20% взаимно обратными действиями."];
        tip="Сначала найди 10%, разделив число на 10. Тогда 20% — это два таких шага, 5% — половина от 10%, а 1% — десятая часть от 10%.";
      } else if(title.includes("уравнен") || title.includes("выражен")) {
        deep=[
          "Буква в выражении обозначает переменную — число, значение которого может меняться. Числовое выражение содержит только числа и знаки действий, буквенное — ещё и переменные. Значение выражения получают после подстановки конкретных чисел.",
          "Уравнение — равенство с неизвестным. Решить его означает найти все допустимые значения неизвестного, при которых равенство становится верным. Корень обязательно проверяют подстановкой в исходную запись, а не только в преобразованную строку.",
          "Равносильные преобразования сохраняют множество решений. Можно прибавить одно и то же число к обеим частям, вычесть его, умножить обе части на одно число или разделить на ненулевое число. Когда переносишь слагаемое через знак равенства, фактически выполняешь одинаковое действие с обеими частями.",
          "Подобные слагаемые имеют одинаковую буквенную часть. Складывают только их коэффициенты: 4x + 3x = 7x. Но 4x и 4x² не являются подобными, потому что буквенные части различаются."
        ];
        process=["Раскрой скобки, если это требуется, и приведи подобные слагаемые.","Перенеси слагаемые с переменной в одну сторону, числа — в другую, меняя знак при переносе.","Раздели обе части на коэффициент при неизвестном.","Подставь найденное значение в исходное уравнение и проверь равенство."];
        errors=["Менять знак при переносе не понимая, какое действие выполняется с обеими частями.","Складывать неподобные слагаемые.","Делить на выражение, которое может равняться нулю, без проверки.","Не выполнять проверку корня."];
        tip="Уравнение удобно воспринимать как весы: всё, что делаешь с одной чашей, делай и с другой. Тогда равновесие сохраняется.";
      } else if(title.includes("делим") || title.includes("кратн") || title.includes("прост")) {
        deep=[
          "Если натуральное число a делится на b без остатка, то b является делителем a, а a является кратным b. Делители не могут быть больше самого числа, а кратных у ненулевого натурального числа бесконечно много.",
          "Простое число имеет ровно два натуральных делителя: 1 и само себя. Составное число имеет больше двух делителей. Число 1 не относят ни к простым, ни к составным.",
          "Разложение на простые множители помогает находить наибольший общий делитель и наименьшее общее кратное. Для НОД берут общие простые множители в наименьших степенях, для НОК — все множители в наибольших степенях.",
          "Признаки делимости позволяют быстро проверить число без письменного деления: на 2 смотрят по последней цифре, на 5 — по последней цифре 0 или 5, на 10 — по последнему нулю, на 3 и 9 — по сумме цифр."
        ];
        process=["Разложи числа на простые множители.","Для НОД выбери общие множители и возьми их минимальные степени.","Для НОК собери все встречающиеся множители и возьми максимальные степени.","Проверь результат: НОД должен делить оба числа, а НОК должен делиться на оба числа."];
        errors=["Считать единицу простым числом.","Путать делитель и кратное.","Для НОК брать только общие множители.","Забывать проверить, что найденное число делится на исходные."];
        tip="Запомни: НОД — то, что у чисел общее; НОК — число, в которое оба числа помещаются без остатка.";
      } else if(title.includes("рациональ") || title.includes("отрицатель")) {
        deep=[
          "Рациональные числа включают натуральные числа, ноль, противоположные им отрицательные числа и дроби. Их можно расположить на координатной прямой. Чем правее число, тем оно больше.",
          "У отрицательных чисел больший модуль означает меньшее число: −8 меньше −3, потому что −8 расположен левее. Модуль числа — расстояние от него до нуля, поэтому модуль не бывает отрицательным.",
          "При сложении чисел с одинаковыми знаками складывают модули и сохраняют знак. При разных знаках вычитают меньший модуль из большего и ставят знак числа с большим модулем. Вычитание заменяют сложением противоположного числа.",
          "При умножении и делении одинаковые знаки дают положительный результат, разные — отрицательный. Деление на ноль не определено."
        ];
        process=["Определи знаки чисел.","Для сложения сравни модули и выбери правило одинаковых или разных знаков.","Для вычитания замени вычитаемое противоположным числом и выполни сложение.","Проверь положение ответа на координатной прямой и знак результата."];
        errors=["Считать −8 больше −3 из-за большего модуля.","Терять знак при вычитании отрицательного числа.","Ставить отрицательный знак при умножении двух отрицательных чисел.","Путать модуль с самим числом."];
        tip="Числовая прямая решает спор быстрее памяти: правее — больше, левее — меньше. Отрицательные числа живут слева от нуля.";
      } else {
        deep=[
          "В математике важно не только выполнить действие, но и понять, почему выбран именно этот способ. Сначала определи, какие величины даны, что требуется найти и какие связи между ними известны.",
          "Любое вычисление можно проверить другим способом: обратным действием, оценкой порядка величины, подстановкой или сравнением с простым частным случаем. Такая проверка помогает поймать ошибку до того, как она испортит всю задачу.",
          "Записывай промежуточные шаги. Если решение состоит из нескольких действий, одна аккуратная строка на каждый переход делает ход рассуждений понятным и тебе, и проверяющему."
        ];
        process=["Выпиши данные и вопрос задачи.","Выбери правило или формулу и объясни, почему они подходят.","Выполни вычисления по порядку.","Проверь единицы измерения, знак и примерную величину ответа."];
        errors=["Начинать считать, не разобравшись, что требуется найти.","Пропускать промежуточные действия.","Не проверять единицы и знак результата.","Округлять слишком рано."];
        tip="Перед вычислением попробуй прикинуть ответ. Если получилось число в десять раз больше ожидаемого, ищи ошибку в записи или переводе единиц.";
      }
    } else if(id==="russian") {
      deep=[
        "В русском языке форма слова и его роль в предложении связаны. Поэтому правило нельзя применять только по последней букве: сначала определи часть речи и грамматические признаки, затем найди нужную орфограмму или пунктуационное условие.",
        "При разборе слова полезно идти от общего к частному: найди начальную форму, определи постоянные признаки, затем изменяемые формы. Это помогает отличить новое однокоренное слово от формы того же слова и не смешать морфемный разбор с словообразовательным.",
        "Орфографическое решение должно опираться на проверяемое правило. Подбери проверочное слово, измени форму, найди зависимость от спряжения или разряда. Если слово относится к исключениям, запомни его отдельно и не пытайся подогнать под общее правило."
      ];
      process=["Прочитай всё предложение и пойми смысл слова.","Определи часть речи и начальную форму.","Установи грамматические признаки, которые важны для этого правила.","Примени правило и объясни, почему другие варианты написания не подходят."];
      errors=["Определять часть речи только по вопросу, не учитывая контекст.","Путать форму одного слова и однокоренное слово.","Выбирать написание на слух, не проверяя орфограмму.","Пропускать исключения и зависимые слова."];
      tip="Для сложного написания задай себе три вопроса: какая это часть речи, в какой форме стоит слово и какое правило именно здесь работает.";
    } else if(id==="english") {
      deep=[
        "Английскую грамматику удобнее изучать как конструктор: сначала подлежащее, затем вспомогательный или смысловой глагол, после него остальные части предложения. Вопросы и отрицания часто строятся не перестановкой слов наугад, а с помощью вспомогательного глагола.",
        "Обращай внимание на временные указатели, но не выбирай время только по одному слову. Сначала выясни, когда происходит действие, завершено ли оно, является ли привычкой, планом или решением в момент речи.",
        "Запоминай не отдельное правило, а целую модель с примером. Например, после модального глагола can используется начальная форма смыслового глагола без to. Одна хорошо выученная конструкция поможет составить десятки собственных предложений."
      ];
      process=["Найди подлежащее и смысловой глагол.","Определи время или коммуникативную задачу: факт, привычка, событие в прошлом, план, просьба.","Проверь, нужен ли вспомогательный или модальный глагол.","Проверь форму смыслового глагола и порядок слов."];
      errors=["Добавлять окончание -s после does.","Использовать did и одновременно ставить глагол в прошедшую форму.","Путать исчисляемые и неисчисляемые существительные.","Переводить английскую конструкцию слово в слово с русского."];
      tip="Учи грамматику короткими моделями: утверждение, вопрос и отрицание. Сразу проговаривай все три варианта вслух.";
    } else if(id==="biology") {
      deep=[
        "В биологии важно связывать строение с функцией. Любой орган или клеточная структура существует не сам по себе: форма, расположение и особенности клеток помогают выполнять определённую работу в организме.",
        "Растение — единый организм. Корень получает воду и минеральные вещества, стебель связывает органы и проводит вещества, листья участвуют в фотосинтезе и газообмене, а цветок обеспечивает половое размножение. Нарушение работы одного органа влияет на остальные.",
        "Не смешивай процессы, которые происходят одновременно. Фотосинтез требует света и идёт в хлоропластах, дыхание обеспечивает клетки энергией и продолжается постоянно. Испарение воды помогает движению воды по растению, но не заменяет питание."
      ];
      process=["Назови структуру или орган и его основные части.","Опиши, где он расположен и с чем связан.","Объясни функцию и механизм работы.","Приведи пример растения или жизненной ситуации, где эта функция особенно заметна."];
      errors=["Называть функцию без объяснения механизма.","Смешивать фотосинтез и дыхание.","Считать, что органы растения работают независимо друг от друга.","Забывать, что живые клетки нуждаются в энергии постоянно."];
      tip="Запоминай органы растения по маршруту веществ: почва → корень → стебель → лист; продукты фотосинтеза затем направляются к другим органам.";
    } else if(id==="geography") {
      deep=[
        "Географическое явление следует рассматривать через место, причины и последствия. Одно и то же явление может выглядеть по-разному в зависимости от широты, высоты, рельефа, близости океана и деятельности человека.",
        "На карте всегда проверяй масштаб, условные знаки и направление. Координаты помогают точно указать положение, масштаб переводит расстояние с карты в расстояние на местности, а легенда объясняет символы.",
        "Природные оболочки взаимосвязаны. Климат влияет на реки и почвы, рельеф меняет направление стока, растительность удерживает влагу и защищает почву, а человек способен заметно изменить природный комплекс."
      ];
      process=["Назови географический объект или процесс.","Найди его на карте или определи по координатам.","Выдели природные и хозяйственные факторы.","Объясни последствия и сравни с другим районом или примером."];
      errors=["Путать направление ветра с направлением, куда он дует.","Забывать переводить масштаб в те же единицы.","Смешивать абсолютную высоту и относительное превышение.","Объяснять природное явление одной причиной, игнорируя другие факторы."];
      tip="Для любого географического объекта запомни связку: где расположен → почему здесь → как влияет на окружающую территорию.";
    } else if(id==="history-russia" || id==="world-history") {
      deep=[
        "Историческое событие нельзя понять по одной дате. Важно знать, что происходило до него, какие силы участвовали, какие цели они преследовали и к каким изменениям привели последствия.",
        "Различай повод и причины. Поводом может стать конкретный эпизод, но причины обычно формируются долго: соперничество за власть, ресурсы, торговые пути, землю, влияние или религиозные разногласия.",
        "Исторические источники рассказывают о прошлом с определённой точки зрения. Летопись, закон, письмо, археологическая находка и позднейшая книга имеют разный характер. Сопоставление источников помогает отделять факт от легенды и авторской оценки."
      ];
      process=["Определи время и место события.","Назови участников и их интересы.","Раздели причины, повод и ход событий.","Сформулируй ближайшие и долгосрочные последствия.","Проверь дату и вывод по историческому источнику."];
      errors=["Учить дату без понимания последовательности событий.","Путать причину события с поводом.","Считать, что одно событие всегда имеет только одну причину.","Переносить современные понятия на людей прошлого без объяснения контекста."];
      tip="Составляй цепочку «предпосылки → причина → событие → результат → последствия». Так даты связываются в историю, а не остаются разрозненными цифрами.";
    } else if(id==="literature") {
      deep=[
        "Художественный текст читают на двух уровнях. На первом выясняют, что буквально происходит: кто действует, где, когда и почему. На втором исследуют, как автор организовал рассказ и какое отношение к героям и событиям формируется у читателя.",
        "Не путай автора, рассказчика и героя. Автор создаёт произведение, рассказчик ведёт повествование, а персонаж участвует в событиях. Иногда рассказчик близок к автору, но это не означает, что их взгляды полностью совпадают.",
        "Подтверждай выводы деталями текста. Если ты называешь героя смелым, укажи поступок или слова, которые это доказывают. Если определяешь настроение стихотворения, объясни, какие образы, ритм и интонация создают такое впечатление."
      ];
      process=["Определи жанр и ситуацию произведения.","Найди центральный конфликт или переживание.","Проследи, как меняются герои и композиция.","Выдели детали и средства выразительности.","Сформулируй идею и подтвердить её текстом."];
      errors=["Пересказывать сюжет вместо анализа.","Подменять доказательство фразой «мне кажется».","Считать героя и автора одним лицом.","Называть тему и идею одним и тем же."];
      tip="Каждый вывод о произведении проверяй вопросом: «На какой эпизод, слово или художественную деталь я могу сослаться?»";
    } else {
      deep=[
        "В этой теме важно не просто запомнить название или определение, а понять, как знание применяется на практике. Свяжи понятие с конкретным предметом, действием, музыкальным произведением, изображением или жизненной ситуацией.",
        "Сначала выдели элементы и их назначение, затем посмотри, как они взаимодействуют. После этого попробуй описать результат своими словами и привести собственный пример. Такой способ помогает перенести знания на новый материал.",
        "Если тема связана с выполнением действия, соблюдай последовательность и требования безопасности. Если она связана с анализом произведения или объекта, опирайся на наблюдаемые признаки, а не на случайное впечатление."
      ];
      process=["Выдели главное понятие и его признаки.","Рассмотри конкретный пример или образец.","Объясни, как отдельные элементы связаны между собой.","Примени правило на новом примере и оцени результат."];
      errors=["Запоминать название без понимания смысла.","Пропускать порядок действий.","Делать вывод по одному случайному признаку.","Не учитывать правила безопасности и условия выполнения."];
      tip="Попробуй объяснить тему человеку, который не открывал учебник. Если получается без подсказок, значит, ты действительно понял материал.";
    }
    const exampleExplanation=id==="math"
      ? "Смотри не только на итог. Важно понять, какое правило запускает первый шаг, почему каждый следующий переход допустим и чем можно проверить ответ."
      : id==="history-russia"||id==="world-history"
        ? "Раздели пример на дату, участников, причины, ход события и результат. Это превращает отдельное сообщение в историческое объяснение."
        : id==="biology"||id==="geography"
          ? "В примере найди объект, условия, процесс и результат. Затем объясни, какая связь соединяет эти части."
          : "В примере найди исходные данные, ключевое правило и результат. Попробуй пересказать ход рассуждения, не повторяя текст дословно.";
    const paragraphs=String(topic.theory||"").split(/(?<=[.!?])\s+/).filter(Boolean);
    return [
      {id:"main",title:"Главная мысль и определения",text:paragraphs.length?paragraphs:["Начни с главного определения темы."]},
      {id:"deep",title:"Разбираем тему подробно",text:deep},
      {id:"steps",title:"Как применять знания",text:process},
      {id:"example",title:"Разбор примера",text:[topic.example||"Для этой темы пример будет добавлен отдельно.",exampleExplanation]},
      {id:"mistakes",title:"Типичные ошибки",text:errors},
      {id:"memory",title:"Лайфхак и самопроверка",text:[tip,"Перед переходом к тесту попробуй без подсказки ответить: что является главным понятием темы, как работает правило или процесс, какой пример доказывает, что ты понял материал?"]}
    ];
  }
  function readBlockIds(subject,unitIndex,topicIndex) {
    return state.progress.readBlocks[topicKey(subject.id,unitIndex,topicIndex)] || [];
  }
  function topicReadPercent(subject,unitIndex,topicIndex) {
    const topic=subject.units[unitIndex].topics[topicIndex];
    const blocks=getStudyBlocks(subject,topic);
    const read=readBlockIds(subject,unitIndex,topicIndex);
    return Math.round(blocks.filter(function(b){return read.indexOf(b.id)>=0;}).length/blocks.length*100);
  }
  function readTopicCount() {
    let count=0;
    DATA.subjects.forEach(function(subject){
      subject.units.forEach(function(unit,ui){
        unit.topics.forEach(function(topic,ti){if(topicReadPercent(subject,ui,ti)===100)count++;});
      });
    });
    return count;
  }
  function markReadBlock(index) {
    const subject=currentSubject(),topic=currentTopic();
    if(!subject||!topic)return;
    const blocks=getStudyBlocks(subject,topic);
    if(!state.progress.readBlocks)state.progress.readBlocks={};
    const key=topicKey(subject.id,state.unitIndex,state.topicIndex);
    const read=state.progress.readBlocks[key]||[];
    const id=blocks[index].id;
    if(read.indexOf(id)<0)read.push(id);
    state.progress.readBlocks[key]=read;
    save();render();
  }
  function markAllRead() {
    const subject=currentSubject(),topic=currentTopic();
    if(!subject||!topic)return;
    const key=topicKey(subject.id,state.unitIndex,state.topicIndex);
    state.progress.readBlocks[key]=getStudyBlocks(subject,topic).map(function(block){return block.id;});
    save();render();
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
    return booksFor(subject).find(function(book){return (book.id||"main")===id;}) || subject.book;
  }
  function chooseBook(subjectId,bookId) {
    state.selectedBooks[subjectId]=bookId;
    save();
    render();
    notify("Учебник выбран для этого курса.");
  }
  function libraryCard(subjectName,book,subjectId) {
    const isActive=subjectId && activeBook(subjectById(subjectId))===book;
    const badge=isActive?'<span class="pill">Выбран</span>':'<span class="pill">'+esc(subjectName)+'</span>';
    const action=subjectId
      ? '<button class="btn '+(isActive?'outline':'soft')+' small" data-book-choice="'+esc(subjectId)+'::'+esc(book.id||"main")+'">'+(isActive?'Выбран для курса':'Выбрать для курса')+'</button>'
      : '<a class="btn soft small" href="'+esc(book.source)+'" target="_blank" rel="noopener noreferrer">Открыть источник ↗</a>';
    return '<article class="library-card">'+bookCover(book,false)+'<div class="library-info">'+badge+'<h3>'+esc(book.title)+'</h3><p>'+esc(book.authors)+'</p><small>'+esc(book.publisher)+' · '+esc(book.year)+'</small><div class="book-meta-row"><span>ISBN: '+esc(book.isbn||"не указан")+'</span></div><div class="book-status">'+esc(book.fpu)+'</div>'+(book.cover?'':'<div class="book-meta-row">Обложка уточняется</div>')+'<a class="text-link" href="'+esc(book.source)+'" target="_blank" rel="noopener noreferrer">Карточка источника ↗</a>'+action+'</div></article>';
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
      '<div class="stat-card"><div class="stat-icon">✓</div><div><div class="stat-value">'+readTopicCount()+'</div><div class="stat-label">тем прочитано полностью</div></div></div>'+
      '<div class="stat-card"><div class="stat-icon">◎</div><div><div class="stat-value">'+state.progress.testsPassed+'</div><div class="stat-label">тестов пройдено</div></div></div>'+
      '<div class="stat-card"><div class="stat-icon">▤</div><div><div class="stat-value">'+state.progress.completedTopics+'</div><div class="stat-label">тем сдано по тесту</div></div></div></div>';
  }
  function subjectCard(subject) {
    const total=subject.units.reduce(function(n,u){return n+u.topics.length;},0);
    const done=subject.units.reduce(function(n,u,ui){return n+u.topics.reduce(function(m,t,ti){return m+(topicIsDone(subject.id,ui,ti)?1:0);},0);},0);
    let read=0;
    subject.units.forEach(function(u,ui){u.topics.forEach(function(t,ti){read+=topicReadPercent(subject,ui,ti)/100;});});
    const readPercent=Math.round(read/Math.max(1,total)*100);
    return '<button class="subject-card subject-card-rich" data-subject="'+esc(subject.id)+'">'+
      '<span class="subject-icon subject-icon-'+esc(subject.color)+'">'+esc(subject.icon)+'</span>'+
      '<span class="subject-meta"><strong>'+esc(subject.name)+'</strong><small>'+readPercent+'% теории прочитано · '+done+'/'+total+' тестов сдано</small><span class="mini-progress"><i style="width:'+readPercent+'%"></i></span></span><span class="subject-arrow">›</span></button>';
  }
  function header(title, subtitle, badge) {
    return '<div class="page-heading"><div><div class="eyebrow">6 КЛАСС · ЗНАРИУМ</div><h1>'+esc(title)+'</h1><p class="subtitle">'+esc(subtitle)+'</p></div>'+(badge?'<span class="pill">'+esc(badge)+'</span>':'')+'</div>';
  }
  function homePage() {
    if (state.grade!==6) {
      return '<section class="hero"><div class="hero-copy"><div class="eyebrow">ЗНАРИУМ · ОБУЧЕНИЕ</div><h1>Начинаем с шестого класса.</h1><p>Курсы 7–9 классов будут подключаться после проверки учебников и программ. Каталог 6 класса уже доступен.</p><button class="btn light" data-grade="6">Открыть 6 класс →</button></div><div class="hero-art"><div class="hero-book">З</div></div></section>'+
      '<section class="section">'+gradeGrid()+'</section>';
    }
    return '<section class="hero"><div class="hero-copy"><div class="eyebrow">ТВОЯ УЧЕБНАЯ СРЕДА</div><h1>Учись с пониманием.<br>Проверяй себя.</h1><p>Учебный маршрут по основным темам 6 класса: учебники, подробные блоки теории, практика и отдельные тесты.</p><button class="btn light" data-page="courses">Открыть предметы <span>→</span></button></div><div class="hero-art"><span class="hero-spark one">✦</span><div class="hero-book">З</div><span class="hero-spark two">✧</span></div></section>'+
      '<section class="section"><div class="section-head"><div><h2>Твой класс</h2><p>Сейчас полностью проработан каталог 6 класса.</p></div><span class="pill">6–9 классы</span></div>'+gradeGrid()+'</section>'+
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
    let variants=booksFor(s).length>1 ? '<section class="book-variants"><div class="variants-heading"><strong>Варианты учебника</strong><small>Выбери издание, по которому занимается твой класс.</small></div><div class="variant-buttons">'+booksFor(s).map(function(book){const chosen=book===b;return '<button class="variant-button '+(chosen?'chosen':'')+'" data-book-choice="'+esc(s.id)+'::'+esc(book.id||'main')+'"><strong>'+esc(book.title)+'</strong><small>'+esc(book.authors)+'</small><span>'+(chosen?'Выбран':'Выбрать')+'</span></button>';}).join('')+'</div></section>' : '';
    let units=s.units.map(function(u,ui){
      const count=u.topics.length;
      const done=u.topics.reduce(function(n,t,ti){return n+(topicIsDone(s.id,ui,ti)?1:0);},0);
      const read=u.topics.reduce(function(n,t,ti){return n+topicReadPercent(s,ui,ti)/100;},0);
      const percent=Math.round(read/Math.max(1,count)*100);
      return '<button class="unit-card" data-unit="'+ui+'"><span class="unit-number">'+String(ui+1).padStart(2,"0")+'</span><span class="unit-text"><strong>'+esc(u.title)+'</strong><small>'+count+' тем · теория прочитана на '+percent+'% · тестов сдано '+done+'</small><span class="mini-progress"><i style="width:'+percent+'%"></i></span></span><span class="subject-arrow">›</span></button>';
    }).join("");
    return '<button class="back-link" data-page="courses">← Все предметы</button>'+
      header(s.name,s.description,s.units.length+" раздела")+
      '<div class="subject-book-panel">'+bookCover(b,false)+'<div class="book-panel-info"><div class="eyebrow">УЧЕБНИК ДЛЯ КУРСА</div><h2>'+esc(b.title)+'</h2><p>'+esc(b.authors)+'</p><p class="book-publisher">'+esc(b.publisher)+' · '+esc(b.year)+'</p><div class="book-status">'+esc(b.fpu)+'</div><p class="book-note">'+esc(b.note)+'</p><div class="button-row"><a class="btn outline" href="'+esc(b.source)+'" target="_blank" rel="noopener noreferrer">Источник издателя ↗</a><button class="btn" data-unit="0">Начать курс →</button></div></div></div>'+
      '<section class="section"><div class="section-head"><div><h2>Разделы курса</h2><p>Открой раздел, выбери тему и пройди проверку знаний.</p></div></div><div class="unit-list">'+units+'</div></section>';
  }
  function unitPage() {
    const s=currentSubject(),u=currentUnit(); if(!s||!u)return coursesPage();
    const rows=u.topics.map(function(t,ti){
      const done=topicIsDone(s.id,state.unitIndex,ti);
      const read=topicReadPercent(s,state.unitIndex,ti);
      return '<button class="topic-card" data-topic="'+ti+'"><span class="topic-status '+(read===100?'done':'')+'">'+(read===100?'✓':String(ti+1).padStart(2,"0"))+'</span><span class="topic-card-body"><strong>'+esc(t.title)+'</strong><small>Теория прочитана: '+read+'% · '+(done?'Тест сдан':'Тест не сдан')+'</small><span class="mini-progress"><i style="width:'+read+'%"></i></span></span><span class="subject-arrow">›</span></button>';
    }).join("");
    const allQuestions=u.topics.reduce(function(n,t){return n+t.questions.length;},0);
    const revision='<section class="section revision-panel"><div class="section-head"><div><h2>Конспект раздела</h2><p>Сводка всех тем перед контрольной работой.</p></div><span class="pill">Повторение</span></div><div class="revision-list">'+u.topics.map(function(t,ti){return '<article class="revision-item"><div class="revision-heading"><span>ТЕМА '+(ti+1)+'</span><strong>'+esc(t.title)+'</strong></div><p>'+esc(t.theory)+'</p><div class="revision-example"><b>Пример:</b> '+esc(t.example)+'</div></article>';}).join("")+'</div></section>';
    return '<button class="back-link" data-page="subject">← '+esc(s.name)+'</button>'+
      header(u.title,"Раздел курса · "+s.name,u.topics.length+" тем")+
      '<div class="unit-intro"><p>Внутри каждой темы: объяснение, важные понятия, разобранный пример и короткая проверка. После изучения всех тем можно выполнить итоговый тест раздела.</p><button class="btn" data-unit-test="1">Итоговый тест раздела · '+allQuestions+' вопросов</button></div>'+
      revision+
      '<div class="topic-list-large">'+rows+'</div>';
  }
  function lessonPage() {
    const s=currentSubject(),u=currentUnit(),t=currentTopic(); if(!s||!u||!t)return coursesPage();
    const done=topicIsDone(s.id,state.unitIndex,state.topicIndex);
    const blocks=getStudyBlocks(s,t);
    const read=readBlockIds(s,state.unitIndex,state.topicIndex);
    const percent=topicReadPercent(s,state.unitIndex,state.topicIndex);
    const tab=state.lessonTab||"theory";
    let content="";
    if(tab==="theory") {
      content='<div class="theory-intro"><div><div class="eyebrow">ТЕОРИЯ · '+blocks.length+' СМЫСЛОВЫХ БЛОКОВ · '+(Array.isArray(t.studyBlocks)?'РАСШИРЕННЫЙ АВТОРСКИЙ КОНСПЕКТ':'БАЗОВЫЙ КОНСПЕКТ · ДОПОЛНЯЕТСЯ')+'</div><h2>Разберись в теме шаг за шагом</h2><p>Читай блоки по порядку, отмечай изученные и возвращайся к ним в любой момент. Процент обновляется отдельно от теста.</p></div><div class="reading-circle"><strong>'+percent+'%</strong><small>прочитано</small></div></div>'+
        '<div class="reading-progress"><div class="reading-progress-label"><span>Прогресс чтения</span><strong>'+read.length+' из '+blocks.length+' блоков</strong></div><div class="progress-track"><div class="progress-fill" style="width:'+percent+'%"></div></div></div>'+
        '<div class="theory-blocks">'+blocks.map(function(block,i){
          const isRead=read.indexOf(block.id)>=0;
          return '<article class="theory-card '+(isRead?'is-read':'')+'"><div class="theory-card-top"><span class="theory-number">БЛОК '+String(i+1).padStart(2,"0")+'</span>'+(isRead?'<span class="read-pill">✓ Прочитано</span>':'<span class="unread-pill">Не отмечено</span>')+'</div><h3>'+esc(block.title)+'</h3><div class="theory-copy">'+block.text.map(function(paragraph){return '<p>'+esc(paragraph)+'</p>';}).join("")+'</div><button class="read-toggle '+(isRead?'read-toggle-done':'')+'" data-read-block="'+i+'">'+(isRead?'✓ Отмечено':'Отметить блок прочитанным')+'</button></article>';
        }).join("")+'</div>'+
        '<div class="reading-finish"><div><strong>'+(percent===100?'Теория темы изучена':'Не спеши: прочитай оставшиеся блоки')+'</strong><p>'+(percent===100?'Теперь можно перейти к практике и проверить себя.':'Отметь каждый блок после изучения. Это не влияет на оценку теста.')+'</p></div><button class="btn '+(percent===100?'soft':'')+'" data-mark-all-read="1">'+(percent===100?'Все блоки отмечены':'Отметить всю теорию прочитанной')+'</button></div>';
    } else if(tab==="practice") {
      content='<section class="practice-lead"><div class="eyebrow">ПРАКТИКА</div><h2>Закрепи материал</h2><p>Сначала разберись с примером, затем попробуй объяснить каждый шаг самостоятельно. Тест ниже проверяет не память на формулировки, а понимание темы.</p></section>'+
        '<article class="practice-example"><div class="eyebrow">РАЗОБРАННЫЙ ПРИМЕР</div><h3>'+esc(t.title)+'</h3><p>'+esc(t.example)+'</p><div class="practice-note"><strong>Как работать с примером</strong><p>Закрой текст рукой и попробуй повторить решение своими словами. Назови правило, объясни каждый переход и проверь, почему результат имеет смысл.</p></div></article>'+
        '<section class="practice-tasks"><div class="section-head"><div><h2>Задания для самостоятельной тренировки</h2><p>Вопросы можно использовать как устную тренировку, прежде чем запускать итоговый тест.</p></div><span class="pill">'+t.questions.length+' задания</span></div>'+t.questions.map(function(q,i){return '<article class="practice-task"><span class="question-number">ТРЕНИРОВКА '+(i+1)+'</span><h3>'+esc(q.q)+'</h3><p>Обоснуй свой выбор: запиши правило или факт, на котором основан ответ.</p></article>';}).join("")+'</section>'+
        '<div class="reading-finish"><div><strong>Готов проверить знания?</strong><p>Перейди во вкладку теста, когда сможешь объяснить пример и ответить на тренировочные вопросы.</p></div><button class="btn" data-lesson-tab="test">Перейти к тесту →</button></div>';
    } else {
      content='<section class="test-intro"><div class="test-icon">✓</div><div><div class="eyebrow">ИТОГ ПО ТЕМЕ</div><h2>Проверь, насколько хорошо ты понял материал</h2><p>Вопросы перемешиваются при каждой попытке. После проверки увидишь баллы, правильные ответы и объяснения. Для зачёта нужно набрать не менее 60%.</p></div></section>'+
        '<div class="test-specs"><div><strong>'+t.questions.length+'</strong><small>вопроса</small></div><div><strong>60%</strong><small>порог зачёта</small></div><div><strong>Новый</strong><small>порядок заданий</small></div></div>'+
        '<button class="btn test-start" data-topic-test="1">Начать тест по теме →</button>'+
        '<p class="test-separation">Результат теста и процент прочитанной теории учитываются отдельно. Можно сдать тест, но всё равно вернуться и дочитать тему.</p>';
    }
    return '<button class="back-link" data-page="unit">← '+esc(u.title)+'</button>'+
      '<div class="lesson-topline"><span class="pill">'+esc(s.name)+'</span><span class="lesson-count">Тема '+(state.topicIndex+1)+' из '+u.topics.length+'</span></div>'+
      '<h1 class="lesson-title">'+esc(t.title)+'</h1>'+
      '<div class="lesson-overview"><div class="overview-item"><span>Чтение</span><strong>'+percent+'%</strong></div><div class="overview-item"><span>Тест</span><strong>'+(done?'Сдан ✓':'Не сдан')+'</strong></div><div class="overview-item"><span>Блоки теории</span><strong>'+read.length+'/'+blocks.length+'</strong></div></div>'+
      '<nav class="lesson-tabs"><button class="lesson-tab '+(tab==="theory"?"active":"")+'" data-lesson-tab="theory">Теория <small>'+percent+'%</small></button><button class="lesson-tab '+(tab==="practice"?"active":"")+'" data-lesson-tab="practice">Практика</button><button class="lesson-tab '+(tab==="test"?"active":"")+'" data-lesson-tab="test">Тест '+(done?'<span class="tab-check">✓</span>':'')+'</button></nav>'+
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
      let total=0,read=0;
      subject.units.forEach(function(unit,ui){unit.topics.forEach(function(topic,ti){total++;read+=topicReadPercent(subject,ui,ti)/100;});});
      const percent=Math.round(read/Math.max(1,total)*100);
      return '<div class="subject-progress-row"><div class="subject-progress-title"><strong>'+esc(subject.name)+'</strong><b>'+percent+'%</b></div><div class="progress-track"><div class="progress-fill" style="width:'+percent+'%"></div></div><small>'+Math.round(read)+' из '+total+' тем в эквиваленте полного чтения</small></div>';
    }).join("");
    return header("Мой прогресс","Чтение теории и результаты тестирования учитываются отдельно. Можно видеть, что уже изучено, а что ещё нужно повторить.","Личный кабинет")+
      statsMarkup()+
      '<section class="section panel"><div class="panel-title"><h2>Прогресс чтения по предметам</h2><span class="pill">6 класс</span></div><div class="subject-progress-list">'+subjectProgress+'</div></section>'+
      '<section class="section panel"><div class="panel-title"><h2>История тестирований</h2><span class="pill">'+state.progress.history.length+' записей</span></div>'+history+'</section>'+
      '<section class="section notice"><strong>Сохранение:</strong> отметки о прочитанных блоках и результаты тестов сейчас хранятся в браузере на этом устройстве. Серверная синхронизация будет отдельным этапом.</section>';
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
    const bookChoice=event.target.closest("[data-book-choice]");
    if(bookChoice){const parts=bookChoice.dataset.bookChoice.split("::");chooseBook(parts[0],parts[1]);return;}
    const lessonTab=event.target.closest("[data-lesson-tab]");
    if(lessonTab){state.lessonTab=lessonTab.dataset.lessonTab;render();return;}
    const readBlock=event.target.closest("[data-read-block]");
    if(readBlock){markReadBlock(Number(readBlock.dataset.readBlock));return;}
    if(event.target.closest("[data-mark-all-read]")){markAllRead();return;}
    if(event.target.closest("[data-prev-topic]")){if(state.topicIndex>0){state.topicIndex--;state.lessonTab="theory";render();}return;}
    if(event.target.closest("[data-next-topic]")){const u=currentUnit();if(u&&state.topicIndex<u.topics.length-1){state.topicIndex++;state.lessonTab="theory";render();}return;}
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
              state.subjectId=s.id;state.unitIndex=ui;state.topicIndex=ti;state.page="lesson";render();return;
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
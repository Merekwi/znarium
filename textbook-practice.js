/* Знариум: задания в учебниковом формате для всех активных курсов.
   Авторские упражнения строятся на содержании конкретного урока и проходят автопроверку.
   Это не маркировка задания как дословно взятого из печатного учебника. */
(function () {
  "use strict";

  var PROFILES = {
    math: {choose:"Решите задание и выберите правильный результат",statement:"Проверка математических утверждений",correction:"Исправление ошибки в решении",cloze:"Дополнение математического определения",match:"Соотнесение математического понятия и определения"},
    russian: {choose:"Выполните языковое задание",statement:"Проверка языковых утверждений",correction:"Исправление грамматической или орфографической ошибки",cloze:"Дополнение языкового правила",match:"Соотнесение языкового термина и определения"},
    literature: {choose:"Ответьте на вопрос по литературному материалу",statement:"Проверка литературных фактов",correction:"Исправление ответа по содержанию произведения",cloze:"Дополнение литературоведческого понятия",match:"Соотнесение литературного термина и определения"},
    english: {choose:"Выполните упражнение по английскому языку",statement:"Проверка грамматических и лексических форм",correction:"Исправление грамматической ошибки",cloze:"Дополнение языкового правила",match:"Соотнесение грамматического термина и определения"},
    "history-russia": {choose:"Ответьте на вопрос по истории России",statement:"Проверка исторических утверждений",correction:"Исправление исторической ошибки",cloze:"Дополнение исторического понятия",match:"Соотнесение исторического термина и определения"},
    "world-history": {choose:"Ответьте на вопрос по всеобщей истории",statement:"Проверка исторических утверждений",correction:"Исправление исторической ошибки",cloze:"Дополнение исторического понятия",match:"Соотнесение исторического термина и определения"},
    geography: {choose:"Выполните задание по географическому материалу",statement:"Проверка географических утверждений и данных",correction:"Исправление географической ошибки",cloze:"Дополнение географического определения",match:"Соотнесение географического термина и определения"},
    biology: {choose:"Выполните задание по биологии",statement:"Проверка биологических утверждений",correction:"Исправление биологической ошибки",cloze:"Дополнение биологического определения",match:"Соотнесение биологического термина и функции"},
    art: {choose:"Выполните задание по изобразительному искусству",statement:"Проверка утверждений о художественных средствах",correction:"Исправление ошибки в анализе произведения",cloze:"Дополнение понятия об искусстве",match:"Соотнесение художественного термина и определения"},
    music: {choose:"Выполните задание по музыкальному материалу",statement:"Проверка утверждений о музыке",correction:"Исправление ошибки в музыкальном анализе",cloze:"Дополнение музыкального определения",match:"Соотнесение музыкального термина и определения"},
    technology: {choose:"Выполните технологическое задание",statement:"Проверка технологических утверждений",correction:"Исправление ошибки в описании процесса",cloze:"Дополнение технологического понятия",match:"Соотнесение инструмента, материала и назначения"},
    pe: {choose:"Ответьте на вопрос по физической культуре",statement:"Проверка правил и спортивных утверждений",correction:"Исправление ошибки в описании техники",cloze:"Дополнение понятия по физической культуре",match:"Соотнесение двигательного термина и определения"},
    "german-primary": {choose:"Выполните упражнение по немецкому языку",statement:"Проверка немецких грамматических форм",correction:"Исправление ошибки в немецком предложении",cloze:"Дополнение правила немецкой грамматики",match:"Соотнесение немецкого термина и объяснения"},
    "german-second": {choose:"Выполните упражнение по немецкому языку",statement:"Проверка немецких грамматических форм",correction:"Исправление ошибки в немецком предложении",cloze:"Дополнение правила немецкой грамматики",match:"Соотнесение немецкого термина и объяснения"},
    "french-primary": {choose:"Выполните упражнение по французскому языку",statement:"Проверка французских грамматических форм",correction:"Исправление ошибки во французском предложении",cloze:"Дополнение правила французской грамматики",match:"Соотнесение французского термина и объяснения"},
    "french-second": {choose:"Выполните упражнение по французскому языку",statement:"Проверка французских грамматических форм",correction:"Исправление ошибки во французском предложении",cloze:"Дополнение правила французской грамматики",match:"Соотнесение французского термина и объяснения"},
    "english-second": {choose:"Выполните упражнение по английскому языку",statement:"Проверка английских грамматических форм",correction:"Исправление ошибки в английском предложении",cloze:"Дополнение правила английской грамматики",match:"Соотнесение английского термина и объяснения"},
    "english-advanced": {choose:"Выполните углублённое упражнение по английскому языку",statement:"Проверка сложных грамматических конструкций",correction:"Исправление ошибки в английской конструкции",cloze:"Дополнение грамматического правила",match:"Соотнесение языкового термина и определения"},
    "chinese-second": {choose:"Выполните упражнение по китайскому языку",statement:"Проверка лексики и грамматических конструкций",correction:"Исправление ошибки в китайской фразе",cloze:"Дополнение языкового правила",match:"Соотнесение языкового термина и значения"},
    "russian-native": {choose:"Ответьте на вопрос по родному русскому языку",statement:"Проверка языковых и культурных утверждений",correction:"Исправление ошибки в языковом разборе",cloze:"Дополнение языкового понятия",match:"Соотнесение языкового термина и определения"},
    "native-literature": {choose:"Ответьте на вопрос по родной литературе",statement:"Проверка литературных фактов",correction:"Исправление ответа по содержанию текста",cloze:"Дополнение литературоведческого понятия",match:"Соотнесение литературного термина и определения"}
  };

  function clean(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }
  function plain(value) {
    if (typeof value === "string") return clean(value);
    if (Array.isArray(value)) return value.map(plain).filter(Boolean).join(" ");
    if (value && typeof value === "object") return clean(value.text || value.title || value.value || "");
    return "";
  }
  function addUnique(list, value, max) {
    var text = clean(value);
    if (!text || text.length < 24) return;
    var key = text.toLocaleLowerCase("ru");
    if (list.some(function (item) { return item.toLocaleLowerCase("ru") === key; })) return;
    if (list.length < max) list.push(text);
  }
  function escapeRegExp(value) {
    var special = ".^$*+?()[]{}|\\";
    return String(value).split("").map(function (ch) {
      return special.indexOf(ch) >= 0 ? "\\" + ch : ch;
    }).join("");
  }
  function maskTerm(text, term) {
    var re;
    try { re = new RegExp(escapeRegExp(term), "iu"); } catch (e) { return ""; }
    if (!re.test(text)) return "";
    return text.replace(re, "________");
  }
  function splitSentences(text) {
    return String(text || "").split(/(?<=[.!?])\s+/).map(clean).filter(function (s) {
      return s.length >= 35 && s.length <= 280;
    });
  }
  function collectMaterial(topic, articles) {
    var facts = [];
    var sections = [];
    var terms = [];
    var tables = [];
    function addFact(value) {
      splitSentences(plain(value)).forEach(function (sentence) { addUnique(facts, sentence, 100); });
    }
    addFact(topic.theory);
    addFact(topic.example);
    (articles || []).forEach(function (article) {
      addFact(article.summary);
      addFact(article.takeaway);
      addFact(article.conclusion);
      if (article.example) addFact(article.example.text || article.example);
      (Array.isArray(article.keyTerms) ? article.keyTerms : []).forEach(function (term) {
        var t = clean(term);
        if (t.length >= 3 && t.length <= 70 && !terms.some(function (v) { return v.toLocaleLowerCase("ru") === t.toLocaleLowerCase("ru"); })) terms.push(t);
      });
      (article.sections || []).forEach(function (section) {
        sections.push(section);
        addFact(section.paragraphs);
        addFact(section.text);
        addFact(section.bullets);
        if (section.table) tables.push(section);
      });
    });
    facts.forEach(function (sentence) {
      var m = sentence.match(/^\s*([^,;.!?—–:]{3,55}?)\s+(?:—|–|это|называют|обозначает|является|представляет собой)\s+/iu);
      if (m) {
        var candidate = clean(m[1]).replace(/^(?:например|так|при этом|однако)\s+/iu, "");
        if (candidate.length >= 3 && candidate.length <= 55 &&
            !terms.some(function (v) { return v.toLocaleLowerCase("ru") === candidate.toLocaleLowerCase("ru"); })) terms.push(candidate);
      }
    });
    return { facts:facts, sections:sections, terms:terms, tables:tables };
  }
  function makeTask(subject, topic, type, prompt, answer, explanation, aliases) {
    var value = clean(answer);
    if (!clean(prompt) || !value) return null;
    return {
      exerciseType: type,
      prompt: prompt,
      expectedAnswers: [value].concat(Array.isArray(aliases) ? aliases : []),
      displayAnswer: value,
      explanation: clean(explanation) || "Ответ следует из материала изученного урока.",
      source: "Формат учебного упражнения · материал урока «" + clean(topic.title) + "»."
    };
  }
  function build(subject, topic, articles) {
    if (!subject || !topic) return [];
    var profile = PROFILES[subject.id] || {choose:"Выполните задание по теме",statement:"Проверка утверждений",correction:"Исправление ошибки",cloze:profile.cloze,match:"Соотнесение понятия и определения"};
    var material = collectMaterial(topic, articles || []);
    var tasks = [];
    var usedPrompts = Object.create(null);
    function add(task) {
      if (!task) return;
      var key = clean(task.prompt).toLocaleLowerCase("ru");
      if (usedPrompts[key]) return;
      usedPrompts[key] = true;
      tasks.push(task);
    }

    /* Тип 1. Вопрос с кратким ответом, оформленный как упражнение учебника. */
    var questions = Array.isArray(topic.questions) ? topic.questions.slice(0, 2) : [];
    questions.forEach(function (q) {
      var options = Array.isArray(q.options) ? q.options.map(clean).filter(Boolean) : [];
      var answerIndex = Number.isInteger(q.answer) ? q.answer : -1;
      if (!options.length || answerIndex < 0 || answerIndex >= options.length) return;
      var correct = options[answerIndex];
      var choiceList = options.map(function (option, index) { return (index + 1) + ") " + option; }).join("\n");
      var explanation = clean(q.why) || "Правильный вариант соответствует изученному правилу и материалу урока.";
      add(makeTask(subject, topic, "Выбор ответа с записью номера",
        profile.choose + ": " + clean(q.q) + "\n" + choiceList + "\nЗапишите номер правильного ответа.",
        String(answerIndex + 1), explanation));
      /* Тип 2. Проверка набора утверждений, а не повтор того же выбора. */
      var truthPattern = options.map(function (_, index) { return index === answerIndex ? "В" : "Н"; }).join("");
      var statements = options.map(function (option, index) { return String.fromCharCode(97 + index) + ") " + option; }).join("\n");
      add(makeTask(subject, topic, profile.statement,
        "Оцените варианты к вопросу «" + clean(q.q) + "».\n" + statements +
        "\nЗапишите последовательность букв: В — верно, Н — неверно. Например: ВННВ.",
        truthPattern,
        "Верным является только вариант " + String.fromCharCode(97 + answerIndex) + "). " + explanation,
        [truthPattern.split("").join(" "), truthPattern.split("").join(",")]));
      /* Тип 3. Найдите и исправьте ошибку в готовом ответе. */
      var wrongIndex = options.findIndex(function (_, index) { return index !== answerIndex; });
      if (wrongIndex >= 0) {
        add(makeTask(subject, topic, profile.correction,
          "Ученик ответил на вопрос «" + clean(q.q) + "» так: «" + options[wrongIndex] +
          "». Исправьте ответ и запишите правильную формулировку полностью.",
          correct, explanation));
      }
    });

    /* Тип 4. Восстановление пропущенного понятия в определении или объяснении. */
    var records = [];
    material.terms.forEach(function (term) {
      var candidateFacts = material.facts.filter(function (fact) {
        return fact.toLocaleLowerCase("ru").indexOf(term.toLocaleLowerCase("ru")) >= 0;
      });
      var chosen = candidateFacts.find(function (fact) {
        return /—|–|\bэто\b|\bназывают\b|\bобозначает\b|\bявляется\b|\bпредставляет собой\b/iu.test(fact);
      }) || candidateFacts[0];
      if (!chosen) return;
      var masked = maskTerm(chosen, term);
      if (!masked || masked === chosen) return;
      if (records.some(function (record) { return record.term.toLocaleLowerCase("ru") === term.toLocaleLowerCase("ru"); })) return;
      records.push({ term:term, fact:chosen, masked:masked });
    });
    records.slice(0, 8).forEach(function (record) {
      add(makeTask(subject, topic, "Дополнение определения",
        "Восстановите пропущенное понятие в тексте по теме «" + clean(topic.title) + "»:\n«" + record.masked + "»\nВведите термин или словосочетание.",
        record.term,
        "В пропуске требуется понятие «" + record.term + "». Оно раскрывается в соответствующем разделе теории."));
    });

    /* Тип 5. Выберите понятие по определению. Подходит для всех предметных областей. */
    if (records.length >= 4) {
      var optionTerms = records.slice(0, 4);
      optionTerms.slice(0, 3).forEach(function (record, index) {
        var ordered = optionTerms.map(function (item) { return item.term; });
        var correctPosition = (index * 2 + 1) % ordered.length;
        var target = optionTerms[index];
        ordered = ordered.filter(function (term) { return term.toLocaleLowerCase("ru") !== target.term.toLocaleLowerCase("ru"); });
        ordered.splice(correctPosition, 0, target.term);
        var list = ordered.map(function (term, i) { return (i + 1) + ") " + term; }).join("\n");
        add(makeTask(subject, topic, profile.match,
          "Прочитайте описание: «" + target.masked +
          "»\nВыберите термин из списка:\n" + list + "\nЗапишите номер подходящего термина.",
          String(ordered.findIndex(function (term) { return term.toLocaleLowerCase("ru") === target.term.toLocaleLowerCase("ru"); }) + 1),
          "Описание относится к понятию «" + target.term + "»."));
      });
    }

    /* Тип 6. Задания по таблицам, если теория содержит табличные данные. */
    var tableCount = 0;
    material.tables.forEach(function (section) {
      if (tableCount >= 3) return;
      var table = section.table;
      if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return;
      table.rows.forEach(function (row) {
        if (tableCount >= 3 || !Array.isArray(row) || row.length < 2) return;
        var cellIndex = row.findIndex(function (cell) { return clean(cell).length > 0; });
        if (cellIndex < 0) return;
        var answer = clean(row[cellIndex]);
        var context = row.map(function (cell, index) {
          return index === cellIndex ? "________" : clean(cell);
        }).join(" | ");
        add(makeTask(subject, topic, "Работа с таблицей",
          "Используйте таблицу «" + clean(section.title || topic.title) + "».\nСтолбцы: " +
          table.headers.map(clean).join(" | ") + "\nСтрока: " + context +
          "\nВосстановите пропущенное значение.",
          answer,
          "Значение прямо указано в строке таблицы для раздела «" + clean(section.title || topic.title) + "»."));
        tableCount++;
      });
    });

    /* Тип 7. Работа с примером: только если конкретный термин действительно встречается
       в примере, чтобы не придумывать данные и не подменять условие. */
    var example = clean(topic.example);
    if (example.length >= 35) {
      var exampleRecord = records.find(function (record) {
        return example.toLocaleLowerCase("ru").indexOf(record.term.toLocaleLowerCase("ru")) >= 0;
      });
      if (exampleRecord) {
        var maskedExample = maskTerm(example, exampleRecord.term);
        add(makeTask(subject, topic, "Применение понятия в примере",
          "Прочитайте пример из урока «" + clean(topic.title) + "» и восстановите понятие:\n«" +
          maskedExample + "»\nВведите пропущенный термин.",
          exampleRecord.term,
          "В данном примере используется понятие «" + exampleRecord.term + "»."));
      }
    }

    /* Тип 8. Объяснение к вопросу как основание для ответа. */
    questions.forEach(function (q) {
      var options = Array.isArray(q.options) ? q.options.map(clean) : [];
      var index = Number.isInteger(q.answer) ? q.answer : -1;
      var why = clean(q.why);
      if (index < 0 || !options[index] || why.length < 25) return;
      add(makeTask(subject, topic, "Ответ по объяснению",
        "Прочитайте объяснение: «" + why + "»\nКакой ответ на вопрос «" + clean(q.q) +
        "» подтверждается этим объяснением? Запишите правильный вариант полностью.",
        options[index], why));
    });

    return tasks.slice(0, 20);
  }

  window.ZNARIUM_BUILD_TEXTBOOK_PRACTICE = build;
  window.ZNARIUM_TEXTBOOK_PRACTICE_READY = true;
})();
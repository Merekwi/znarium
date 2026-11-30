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
      '<div class="stat-card"><div class="stat-icon">✓</div><div><div class="stat-value">'+state.progress.completedTopics+'</div><div class="stat-label">пройдено тем</div></div></div>'+
      '<div class="stat-card"><div class="stat-icon">◎</div><div><div class="stat-value">'+state.progress.testsPassed+'</div><div class="stat-label">завершено тестов</div></div></div>'+
      '<div class="stat-card"><div class="stat-icon">◷</div><div><div class="stat-value">'+state.progress.minutes+'</div><div class="stat-label">минут обучения</div></div></div></div>';
  }
  function subjectCard(subject) {
    const total=subject.units.reduce(function(n,u){return n+u.topics.length;},0);
    const done=subject.units.reduce(function(n,u,ui){return n+u.topics.reduce(function(m,t,ti){return m+(topicIsDone(subject.id,ui,ti)?1:0);},0);},0);
    return '<button class="subject-card subject-card-rich" data-subject="'+esc(subject.id)+'">'+
      '<span class="subject-icon subject-icon-'+esc(subject.color)+'">'+esc(subject.icon)+'</span>'+
      '<span class="subject-meta"><strong>'+esc(subject.name)+'</strong><small>'+total+' тем · '+done+'/'+total+' пройдено</small></span><span class="subject-arrow">›</span></button>';
  }
  function header(title, subtitle, badge) {
    return '<div class="page-heading"><div><div class="eyebrow">6 КЛАСС · ЗНАРИУМ</div><h1>'+esc(title)+'</h1><p class="subtitle">'+esc(subtitle)+'</p></div>'+(badge?'<span class="pill">'+esc(badge)+'</span>':'')+'</div>';
  }
  function homePage() {
    if (state.grade!==6) {
      return '<section class="hero"><div class="hero-copy"><div class="eyebrow">ЗНАРИУМ · ОБУЧЕНИЕ</div><h1>Начинаем с шестого класса.</h1><p>Курсы 7–9 классов будут подключаться после проверки учебников и программ. Каталог 6 класса уже доступен.</p><button class="btn light" data-grade="6">Открыть 6 класс →</button></div><div class="hero-art"><div class="hero-book">З</div></div></section>'+
      '<section class="section">'+gradeGrid()+'</section>';
    }
    return '<section class="hero"><div class="hero-copy"><div class="eyebrow">ТВОЯ УЧЕБНАЯ СРЕДА</div><h1>Учись с пониманием.<br>Проверяй себя.</h1><p>Полный маршрут по программе 6 класса: учебники, разделы, объяснения, примеры и тесты после каждой темы.</p><button class="btn light" data-page="courses">Открыть предметы <span>→</span></button></div><div class="hero-art"><span class="hero-spark one">✦</span><div class="hero-book">З</div><span class="hero-spark two">✧</span></div></section>'+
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
      return '<button class="unit-card" data-unit="'+ui+'"><span class="unit-number">'+String(ui+1).padStart(2,"0")+'</span><span class="unit-text"><strong>'+esc(u.title)+'</strong><small>'+count+' тем · '+done+' завершено</small></span><span class="subject-arrow">›</span></button>';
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
      return '<button class="topic-card" data-topic="'+ti+'"><span class="topic-status '+(done?'done':'')+'">'+(done?'✓':String(ti+1).padStart(2,"0"))+'</span><span class="topic-card-body"><strong>'+esc(t.title)+'</strong><small>'+esc(t.theory.slice(0,112))+'…</small></span><span class="subject-arrow">›</span></button>';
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
    return '<button class="back-link" data-page="unit">← '+esc(u.title)+'</button>'+
      '<div class="lesson-topline"><span class="pill">'+esc(s.name)+'</span><span class="lesson-count">Тема '+(state.topicIndex+1)+' из '+u.topics.length+'</span></div>'+
      '<h1 class="lesson-title">'+esc(t.title)+'</h1>'+
      '<div class="lesson-layout"><article class="lesson-main"><section class="lesson-block"><div class="eyebrow">ОБЪЯСНЕНИЕ</div><p>'+esc(t.theory)+'</p></section><section class="example-block"><div class="eyebrow">РАЗОБРАННЫЙ ПРИМЕР</div><p>'+esc(t.example)+'</p></section><section class="lesson-check"><strong>Проверь, что понял тему</strong><p>В коротком тесте '+t.questions.length+' вопроса. После ответа увидишь результат и объяснение каждого задания.</p><button class="btn" data-topic-test="1">Начать тест →</button></section></article><aside class="lesson-aside"><div class="panel"><div class="eyebrow">ТВОЙ РЕЗУЛЬТАТ</div><div class="lesson-done">'+(done?'✓ Тема пройдена':'Тема ещё не завершена')+'</div><small>Чтобы отметить тему пройденной, набери не менее 60% в тесте.</small><div class="progress-track"><div class="progress-fill" style="width:'+(done?100:0)+'%"></div></div></div><div class="panel"><div class="eyebrow">В ЭТОМ РАЗДЕЛЕ</div><strong>'+esc(u.title)+'</strong><p class="aside-muted">'+u.topics.length+' учебных тем</p><button class="text-link" data-page="unit">К списку тем →</button></div></aside></div>';
  }
  function startTopicTest() {
    const s=currentSubject(),t=currentTopic();
    if(!s||!t)return;
    state.quiz={kind:"topic",subjectId:s.id,unitIndex:state.unitIndex,topicIndex:state.topicIndex,title:t.title,questions:makeQuizVariant(t.questions),saved:false};
    state.answers={};state.page="quiz";render();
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
    return header("Мой прогресс","Результаты контрольных проверок и список завершённых тем.","Личный кабинет")+
      statsMarkup()+
      '<section class="section panel"><div class="panel-title"><h2>История тестирований</h2><span class="pill">'+state.progress.history.length+' записей</span></div>'+history+'</section>'+
      '<section class="section notice"><strong>Сохранение:</strong> пока статистика хранится локально в браузере. Регистрация и синхронизация между устройствами подключаются отдельным этапом.</section>';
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
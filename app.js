/* Знариум: интерфейс и базовая логика. */
const SUBJECTS = {
  6: [["Русский язык","Аа","Язык"],["Литература","✎","Язык"],["Английский язык","A","Язык"],["Математика","∑","Точные науки"],["История","⌛","Гуманитарные"],["География","◎","Естественные науки"],["Биология","❀","Естественные науки"],["ОДНКНР","◇","Общество"],["Информатика","⌘","Точные науки"],["Музыка","♫","Творчество"],["ИЗО","▧","Творчество"],["Труд (технология)","⚙","Практика"],["Физкультура","↗","Практика"]],
  7: [["Русский язык","Аа","Язык"],["Литература","✎","Язык"],["Английский язык","A","Язык"],["Алгебра","∑","Точные науки"],["Геометрия","△","Точные науки"],["Вероятность и статистика","%","Точные науки"],["История России","⌛","Гуманитарные"],["Всеобщая история","◷","Гуманитарные"],["География","◎","Естественные науки"],["Биология","❀","Естественные науки"],["Физика","ϟ","Естественные науки"],["Информатика","⌘","Точные науки"],["Обществознание","◉","Общество"],["Музыка","♫","Творчество"],["ИЗО","▧","Творчество"],["Труд (технология)","⚙","Практика"],["Физкультура","↗","Практика"]],
  8: [["Русский язык","Аа","Язык"],["Литература","✎","Язык"],["Английский язык","A","Язык"],["Алгебра","∑","Точные науки"],["Геометрия","△","Точные науки"],["Вероятность и статистика","%","Точные науки"],["История России","⌛","Гуманитарные"],["Всеобщая история","◷","Гуманитарные"],["Обществознание","◉","Общество"],["География","◎","Естественные науки"],["Биология","❀","Естественные науки"],["Физика","ϟ","Естественные науки"],["Химия","⚗","Естественные науки"],["Информатика","⌘","Точные науки"],["Музыка","♫","Творчество"],["ИЗО","▧","Творчество"],["Труд (технология)","⚙","Практика"],["Физкультура","↗","Практика"]],
  9: [["Русский язык","Аа","Язык"],["Литература","✎","Язык"],["Английский язык","A","Язык"],["Алгебра","∑","Точные науки"],["Геометрия","△","Точные науки"],["Вероятность и статистика","%","Точные науки"],["История России","⌛","Гуманитарные"],["Всеобщая история","◷","Гуманитарные"],["Обществознание","◉","Общество"],["География","◎","Естественные науки"],["Биология","❀","Естественные науки"],["Физика","ϟ","Естественные науки"],["Химия","⚗","Естественные науки"],["Информатика","⌘","Точные науки"],["ОБЗР","＋","Практика"],["Труд (технология)","⚙","Практика"],["Физкультура","↗","Практика"]]
};
function readProgress() {
  try { return JSON.parse(localStorage.getItem("znarium_progress") || '{"completedTopics":0,"testsPassed":0,"minutes":0}'); }
  catch (_) { return {completedTopics:0,testsPassed:0,minutes:0}; }
}
const state = {page:"home",grade:Number(localStorage.getItem("znarium_grade")) || 7,subject:null,progress:readProgress()};
const appRoot = document.getElementById("app");
const breadcrumb = document.getElementById("breadcrumb");
const toast = document.getElementById("toast");
let toastTimer;
function saveState() {
  localStorage.setItem("znarium_grade",String(state.grade));
  localStorage.setItem("znarium_progress",JSON.stringify(state.progress));
}
function notify(message) {
  toast.textContent=message; toast.classList.add("show"); clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){toast.classList.remove("show");},2500);
}
function safe(value) {
  return String(value).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});
}
function setPage(page) {
  state.page=page; state.subject=null;
  document.getElementById("sidebar").classList.remove("open");
  render();
}
function setGrade(grade) {
  state.grade=grade; saveState(); render();
}
function openSubject(name) {
  state.subject=name; state.page="subject"; render();
}
function subjectCard(item) {
  return '<button class="subject-card" data-subject="'+safe(item[0])+'"><span class="subject-icon">'+item[1]+'</span><span class="subject-meta"><strong>'+safe(item[0])+'</strong><small>'+safe(item[2])+'</small></span><span class="subject-arrow">›</span></button>';
}
function gradeSelector() {
  let out='<div class="grade-grid">';
  [6,7,8,9].forEach(function(g){
    out+='<button class="grade-card '+(state.grade===g?'selected':'')+'" data-grade="'+g+'"><span class="grade-arrow">↗</span><div class="grade-number">'+g+'</div><div class="grade-label">класс</div></button>';
  });
  return out+'</div>';
}
function stats() {
  return '<div class="stats-row">'+
    '<div class="stat-card"><div class="stat-icon">✓</div><div><div class="stat-value">'+(state.progress.completedTopics||0)+'</div><div class="stat-label">пройдено тем</div></div></div>'+
    '<div class="stat-card"><div class="stat-icon">◎</div><div><div class="stat-value">'+(state.progress.testsPassed||0)+'</div><div class="stat-label">завершено тестов</div></div></div>'+
    '<div class="stat-card"><div class="stat-icon">◷</div><div><div class="stat-value">'+(state.progress.minutes||0)+'</div><div class="stat-label">минут обучения</div></div></div></div>';
}
function homePage() {
  return '<section class="hero"><div class="hero-copy"><div class="eyebrow">ТВОЯ УЧЕБНАЯ СРЕДА</div><h1>Знания складываются<br>в результат.</h1><p>Изучай школьные темы последовательно, разбирай сложные моменты и проверяй себя. Без зубрёжки ради галочки.</p><button class="btn light" data-action="start">Перейти к предметам <span>→</span></button></div><div class="hero-art" aria-hidden="true"><span class="hero-spark one">✦</span><div class="hero-book">З</div><span class="hero-spark two">✧</span></div></section>'+
  '<section class="section"><div class="section-head"><div><h2>Выбери свой класс</h2><p>Программа обучения подстраивается под выбранный класс.</p></div><span class="pill">6–9 классы</span></div>'+gradeSelector()+'</section>'+
  '<section class="section"><div class="section-head"><div><h2>Твой прогресс</h2><p>Статистика занятий на этом устройстве.</p></div><button class="text-link" data-page="progress">Подробная статистика →</button></div>'+stats()+'</section>'+
  '<section class="section"><div class="section-head"><div><h2>Предметы '+state.grade+' класса</h2><p>Выбери предмет, чтобы открыть программу и учебную линию.</p></div><button class="text-link" data-page="courses">Все предметы →</button></div><div class="subject-grid">'+SUBJECTS[state.grade].slice(0,6).map(subjectCard).join("")+'</div></section>'+
  '<section class="section notice"><strong>Важно:</strong> состав предметов может отличаться в зависимости от учебного плана школы и региона. Каталог учебников будет сверяться с актуальным федеральным перечнем, а учебные материалы будут авторскими, а не копиями страниц учебников.</section>';
}
function coursesPage() {
  return '<div class="page-heading"><div><div class="eyebrow">МОЁ ОБУЧЕНИЕ</div><h1>Предметы и курсы</h1><p class="subtitle">Выбери класс и открой нужный предмет. Внутри курса будут учебник, темы, объяснения, практика и проверочные работы.</p></div></div>'+
  '<section class="section" style="margin-top:0"><div class="section-head"><div><h2>Класс</h2><p>Можно изменить выбор в любой момент.</p></div></div>'+gradeSelector()+'</section>'+
  '<section class="section"><div class="section-head"><div><h2>Предметы '+state.grade+' класса</h2><p>'+SUBJECTS[state.grade].length+' учебных направлений в каталоге.</p></div></div><div class="subject-grid">'+SUBJECTS[state.grade].map(subjectCard).join("")+'</div></section>';
}
function libraryPage() {
  return '<div class="page-heading"><div><div class="eyebrow">БИБЛИОТЕКА</div><h1>Учебники</h1><p class="subtitle">Здесь ученик сможет выбрать именно тот учебник, по которому занимается в своей школе.</p></div></div>'+
  '<div class="panel"><div class="panel-title"><h2>Каталог учебной литературы</h2><span class="pill">Формируется</span></div><div class="book-layout"><div><div class="book-placeholder">▤</div></div><div><h3>Сначала проверяем источники</h3><p class="subtitle" style="margin-top:9px">Для каждой книги будут указаны обложка, авторы, издательство, год издания, класс и подтверждённый статус в федеральном перечне.</p><p class="subtitle" style="margin-top:10px">После выбора учебника темы курса будут сопоставлены с его содержанием и порядком глав.</p><div style="margin-top:18px"><button class="btn soft" data-page="courses">Выбрать предмет</button></div></div></div></div>'+
  '<section class="section notice"><strong>Принцип Знариума:</strong> не выдавать старый или неподтверждённый учебник за действующий. Данные каждой позиции будут сопровождаться ссылкой на официальный источник или страницу издательства.</section>';
}
function progressPage() {
  return '<div class="page-heading"><div><div class="eyebrow">ЛИЧНЫЙ КАБИНЕТ</div><h1>Мой прогресс</h1><p class="subtitle">Здесь будет собираться история занятий, результаты тестов и темы, к которым стоит вернуться.</p></div><button class="btn outline small" data-action="reset-progress">Сбросить статистику</button></div>'+stats()+
  '<section class="section panel"><div class="panel-title"><h2>История занятий</h2><span class="pill">Локальный режим</span></div><div class="empty-state"><div class="empty-icon">◷</div><h3>История пока пуста</h3><p>Когда в курсах появятся полноценные уроки и тесты, здесь будут отображаться даты занятий, баллы, правильные ответы и темы для повторения.</p><button class="btn soft" data-page="courses">Открыть предметы</button></div></section>'+
  '<section class="section notice"><strong>Сохранение:</strong> пока прогресс хранится в браузере на этом устройстве. Регистрация и синхронизация между устройствами будут подключены отдельным этапом.</section>';
}
function subjectPage() {
  const topics=["Теория и ключевые определения","Разобранные примеры","Практические задания","Итоговый тест по теме","Повторение и работа над ошибками"];
  const details=["Понятное объяснение без пропуска важных деталей","Пошаговый разбор типовых задач","Задания нескольких уровней сложности","Проверка знаний с баллами и объяснениями","Сохранение ошибок для повторения"];
  let rows="";
  topics.forEach(function(topic,i){rows+='<div class="topic-row"><div><strong>'+topic+'</strong><small>'+details[i]+'</small></div><span class="topic-lock">В разработке</span></div>';});
  return '<div class="page-heading"><div><div class="eyebrow">'+state.grade+' КЛАСС · КУРС</div><h1>'+safe(state.subject||"Предмет")+'</h1><p class="subtitle">Учебная программа будет строиться по выбранному учебнику и соответствовать последовательности его тем.</p></div><button class="btn outline small" data-page="courses">← Все предметы</button></div>'+
  '<div class="panel"><div class="panel-title"><h2>Учебная линия</h2><span class="pill">Следующий этап</span></div><div class="book-layout"><div class="book-placeholder">▤</div><div><h3>Выбери учебник своей школы</h3><p class="subtitle" style="margin-top:9px">Пока каталог проверяется, мы не показываем случайные книги и не подменяем реальные издания выдуманными позициями.</p><p class="subtitle" style="margin-top:10px">Для каждого учебника будут доступны карточка книги, авторы, издательство, год, обложка и ссылка на источник.</p><div style="margin-top:18px"><button class="btn soft" data-page="library">Открыть каталог учебников</button></div></div></div></div>'+
  '<section class="section"><div class="section-head"><div><h2>Структура курса</h2><p>Каждая тема будет включать теорию, примеры, практику и итоговый тест.</p></div></div><div class="topic-list">'+rows+'</div></section>';
}
function render() {
  const pages={home:homePage,courses:coursesPage,library:libraryPage,progress:progressPage,subject:subjectPage};
  const labels={home:"Твоя учебная среда",courses:"Предметы и курсы",library:"Библиотека учебников",progress:"Мой прогресс",subject:state.subject||"Курс"};
  breadcrumb.textContent=labels[state.page]||labels.home;
  appRoot.innerHTML=(pages[state.page]||homePage)();
  document.querySelectorAll(".nav-item").forEach(function(btn){btn.classList.toggle("active",btn.dataset.page===(state.page==="subject"?"courses":state.page));});
}
appRoot.addEventListener("click",function(event){
  const page=event.target.closest("[data-page]"); if(page){setPage(page.dataset.page);return;}
  const grade=event.target.closest("[data-grade]"); if(grade){setGrade(Number(grade.dataset.grade));return;}
  const subject=event.target.closest("[data-subject]"); if(subject){openSubject(subject.dataset.subject);return;}
  const action=event.target.closest("[data-action]"); if(!action)return;
  if(action.dataset.action==="start"){setPage("courses");}
  if(action.dataset.action==="reset-progress"&&confirm("Сбросить статистику обучения на этом устройстве?")){
    state.progress={completedTopics:0,testsPassed:0,minutes:0};saveState();render();notify("Статистика сброшена");
  }
});
document.querySelectorAll(".nav-item").forEach(function(btn){btn.addEventListener("click",function(){setPage(btn.dataset.page);});});
document.querySelector(".brand").addEventListener("click",function(event){event.preventDefault();setPage("home");});
document.getElementById("mobileMenu").addEventListener("click",function(){document.getElementById("sidebar").classList.toggle("open");});
document.getElementById("profileButton").addEventListener("click",function(){notify("Личный кабинет с регистрацией подключим следующим этапом.");});
const search=document.getElementById("globalSearch");
search.addEventListener("keydown",function(event){
  if(event.key==="Enter"&&search.value.trim()){
    const query=search.value.trim().toLocaleLowerCase("ru");
    const found=Object.values(SUBJECTS).flat().find(function(item){return item[0].toLocaleLowerCase("ru").includes(query);});
    if(found)openSubject(found[0]);else notify("Такой предмет пока не найден. Поиск по темам появится после наполнения курсов.");
  }
  if(event.key==="Escape")search.value="";
});
document.addEventListener("keydown",function(event){
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();search.focus();}
  if(event.key==="Escape")document.getElementById("sidebar").classList.remove("open");
});
render();

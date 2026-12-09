const translations = {
  en: {
    navHome: "Home",
    navProjects: "Projects",
    heroName1: "Max",
    heroName2: "Slevin",
    bio1: "I’m a web developer based in Ukraine with 4 years of experience in web development. I value clean code, thoughtful design, and attention to detail, with a focus on creating websites that look good and work smoothly across different devices.",
    bio2: "I believe good development is about finding the right balance between simplicity, functionality, and design. I’m always looking to refine my skills, explore new technologies, and keep up with modern web development practices.",
    techLabel: "Technologies",
    contactLabel: "Contact",
    btnView: "View Projects →",
    projEyebrow: "Selected Work",
    projTitle: "Projects",
    projSub: "Click any project to open",
    roles: ["Front-End Dev", "Back-End Dev", "Web Developer"],
    projects: [
      {
        title: 'KyivGlaz',
        year: '2026',
        tags: ['Python', 'asyncio', 'SQLite', 'Telegram API'],
        summary: 'Live air-raid alert and news bot for a Kyiv Telegram channel.',
        description: 'A real, running Telegram bot that posts air-raid alerts for Kyiv within seconds, using official sources. Each alert is a single message that updates live as threats change, instead of a flood of posts. It also publishes local news with duplicate stories filtered out. Built with async Python and SQLite, it runs 24/7 as a service on a home Linux server.',
        links: [{ label: 'Telegram channel', url: 'https://t.me/kievskiyglas' }]
      },
      {
        title: 'APEX',
        year: '2026',
        tags: ['HTML', 'CSS', 'JS'],
        summary: 'High-impact web design for a fictional luxury car brand.',
        description: 'A personal portfolio project showcasing modern, high-impact web design for the automotive industry. Not tied to a real client - created to explore bold typography, dark UI aesthetics, and dynamic product presentation for a fictional luxury car brand called APEX. The concept includes a striking hero section, a vehicle collection showcase, and a performance-focused stats section highlighting specs and brand credibility. The focus is on strong visual hierarchy, contrast-driven design, and a premium feel suited to the automotive and performance niche.',
        image: './car.webp',
        imgW: 1499,
        imgH: 816
      },
      {
        title: 'Tacoza',
        year: '2025',
        tags: ['Flask', 'HTML', 'CSS', 'JS'],
        summary: 'Responsive small-business website and brand copywriting.',
        description: "A responsive, small-business website project focused on brand copywriting and content strategy for a vibrant Mexican restaurant concept. The aim was to capture the essence of the restaurant's delicious food and inviting atmosphere in a way that stirs up cravings and establishes the brand as genuine, unforgettable, and reliable. This involved crafting the homepage narrative, writing enticing menu descriptions, and organizing the page flow to smoothly lead visitors. The tech stack includes a Flask backend with HTML, CSS, and JS.",
        image: './tacoza.webp',
        imgW: 600,
        imgH: 1013
      }
    ]
  },
  ua: {
    navHome: "Головна",
    navProjects: "Проєкти",
    heroName1: "Макс",
    heroName2: "Слевін",
    bio1: "Я веб-розробник з України з 4-річним досвідом у веб-розробці. Я ціную чистий код, продуманий дизайн та увагу до деталей, зосереджуючись на створенні веб-сайтів, які гарно виглядають і працюють безперебійно на різних пристроях.",
    bio2: "Я вважаю, що гарна розробка — це пошук правильного балансу між простотою, функціональністю та дизайном. Я завжди прагну вдосконалювати свої навички, досліджувати нові технології та йти в ногу з сучасними практиками веб-розробки.",
    techLabel: "Технології",
    contactLabel: "Контакти",
    btnView: "Переглянути проєкти →",
    projEyebrow: "Вибрані роботи",
    projTitle: "Проєкти",
    projSub: "Натисніть на будь-який проєкт, щоб відкрити",
    roles: ["Front-End розробник", "Back-End розробник", "Веб-розробник"],
    projects: [
      {
        title: 'KyivGlaz',
        year: '2026',
        tags: ['Python', 'asyncio', 'SQLite', 'Telegram API'],
        summary: 'Бот повітряних тривог і новин для київського Telegram-каналу.',
        description: 'Справжній робочий Telegram-бот, який за лічені секунди публікує повітряні тривоги для Києва з офіційних джерел. Кожна тривога — це одне повідомлення, яке оновлюється в реальному часі, а не потік окремих постів. Також бот публікує місцеві новини та відсіює дублікати. Написаний на асинхронному Python із SQLite, працює цілодобово як сервіс на домашньому Linux-сервері.',
        links: [{ label: 'Telegram-канал', url: 'https://t.me/kievskiyglas' }]
      },
      {
        title: 'APEX',
        year: '2026',
        tags: ['HTML', 'CSS', 'JS'],
        summary: 'Високоефективний веб-дизайн для вигаданого бренду розкішних автомобілів.',
        description: 'Особистий портфоліо-проєкт, що демонструє сучасний, високоефективний веб-дизайн для автомобільної індустрії. Не прив’язаний до реального клієнта — створений для дослідження сміливої типографіки, темної естетики UI та динамічної презентації продукту для вигаданого бренду розкішних автомобілів під назвою APEX. Концепція включає яскраву головну секцію, вітрину колекції автомобілів та секцію статистики, орієнтовану на продуктивність, що підкреслює характеристики та авторитет бренду. Акцент зроблено на сильній візуальній ієрархії, контрастному дизайні та преміальному відчутті, що підходить для автомобільної та спортивної ніші.',
        image: './car.webp',
        imgW: 1499,
        imgH: 816
      },
      {
        title: 'Tacoza',
        year: '2025',
        tags: ['Flask', 'HTML', 'CSS', 'JS'],
        summary: 'Адаптивний веб-сайт для малого бізнесу та копірайтинг бренду.',
        description: "Адаптивний проєкт веб-сайту для малого бізнесу, зосереджений на копірайтингу бренду та контент-стратегії для яскравої концепції мексиканського ресторану. Мета полягала в тому, щоб передати суть смачної їжі ресторану та запрошуючої атмосфери так, щоб це викликало апетит і утверджувало бренд як справжній, незабутній та надійний. Це включало створення наративу головної сторінки, написання привабливих описів меню та організацію потоку сторінки, щоб плавно вести відвідувачів. Технологічний стек включає бекенд на Flask з HTML, CSS та JS.",
        image: './tacoza.webp',
        imgW: 600,
        imgH: 1013
      }
    ]
  }
};

let currentLang = 'en';
let typingTimer;
let ri = 0, ci = 0, del = false;

function setLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang === 'ua' ? 'uk' : 'en';
  try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('.flag-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });

  buildProjects();
  restartTyping();
}

function buildProjects() {
  const list = document.getElementById('project-list');
  if (!list) return;

  const dict = translations[currentLang];
  list.innerHTML = '';

  dict.projects.forEach((p, i) => {
    const item = document.createElement('div');
    item.className = 'project-item fade-in';
    item.innerHTML =
      '<button class="project-header" onclick="toggleProject(' + i + ')" aria-expanded="false">' +
        '<div>' +
          '<div class="project-meta">' +
            '<span class="project-title">' + p.title + '</span>' +
            '<span class="project-year">' + p.year + '</span>' +
          '</div>' +
          '<p class="project-summary">' + p.summary + '</p>' +
          '<div class="project-tags">' +
            p.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') +
          '</div>' +
        '</div>' +
        '<div class="project-toggle">+</div>' +
      '</button>' +
      '<div class="project-detail">' +
        '<div class="project-detail-inner">' +
          '<div class="project-detail-grid' + (p.image ? '' : ' no-img') + '">' +
            (p.image
              ? '<img src="' + p.image + '" width="' + p.imgW + '" height="' + p.imgH + '" alt="' + p.title + '" loading="lazy">'
              : '') +
            '<div>' +
              '<p>' + p.description + '</p>' +
              (p.links && p.links.length
                ? '<div class="project-links">' + p.links.map(function (l) {
                    return '<a href="' + l.url + '" target="_blank" rel="noopener">' + l.label + ' ↗</a>';
                  }).join('') + '</div>'
                : '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    list.appendChild(item);
  });
}

function restartTyping() {
  clearTimeout(typingTimer);
  const el = document.getElementById('typed-role');
  if (!el) return;

  ri = 0; ci = 0; del = false;
  el.textContent = '';
  const roles = translations[currentLang].roles;

  function tick() {
    const word = roles[ri];
    if (!del) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) { del = true; typingTimer = setTimeout(tick, 1800); return; }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) { del = false; ri = (ri + 1) % roles.length; }
    }
    typingTimer = setTimeout(tick, del ? 50 : 80);
  }

  typingTimer = setTimeout(tick, 600);
}

function toggleProject(i) {
  const item = document.querySelectorAll('.project-item')[i];
  const open = item.classList.toggle('open');
  item.querySelector('.project-header').setAttribute('aria-expanded', open);
}

const PAGES = ['home', 'projects'];

// Pages are addressable as #home / #projects, so links can be shared
// and the browser's back button works.
function showPage(name, fromHistory) {
  if (!PAGES.includes(name)) name = 'home';
  document.querySelectorAll('.page').forEach(function (p) {
    p.classList.toggle('active', p.id === 'page-' + name);
  });
  document.querySelectorAll('.nav-link').forEach(function (b) {
    const active = b.dataset.page === name;
    b.classList.toggle('active', active);
    if (active) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  if (!fromHistory && location.hash !== '#' + name) {
    history.pushState(null, '', name === 'home' ? location.pathname : '#' + name);
  }
  window.scrollTo({ top: 0, behavior: fromHistory ? 'auto' : 'smooth' });
}

window.addEventListener('popstate', function () {
  showPage(location.hash.slice(1) || 'home', true);
});

(function () {
  var container = document.getElementById('stars');
  if (!container || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  for (var i = 0; i < 70; i++) {
    var s = document.createElement('div');
    s.className = 'star';
    var size = Math.random() * 2.5 + 0.5;
    s.style.cssText = 'width:' + size + 'px;height:' + size + 'px;' +
      'left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;' +
      '--dur:' + (Math.random() * 4 + 2).toFixed(1) + 's;' +
      '--delay:' + (Math.random() * 5).toFixed(1) + 's;';
    container.appendChild(s);
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  let lang = 'en';
  try { lang = localStorage.getItem('lang') || ''; } catch (e) { lang = ''; }
  if (!translations[lang]) {
    lang = (navigator.language || '').toLowerCase().startsWith('uk') ? 'ua' : 'en';
  }
  setLanguage(lang);
  showPage(location.hash.slice(1) || 'home', true);
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
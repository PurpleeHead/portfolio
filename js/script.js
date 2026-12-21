(() => {
 const themeToggle = document.querySelector(".theme-toggle");
 const themeIcon = document.querySelector(".theme-toggle__icon");
 const languageToggle = document.querySelector(".language-toggle");

 /* =========================
 Translations
 ========================= */

 const translations = {
 en: {
 "nav.projects": "Projects",
 "nav.about": "About",
 "nav.skills": "Skills",
 "nav.contacts": "Contact",

 "hero.subtitle": "Frontend Developer",
 "hero.title": "I build modern<br />and responsive web interfaces.",
 "hero.status": "Open to work",
 "hero.button": "View projects",
 "hero.stack": "React · TypeScript · Responsive UI · AI-powered products",

 "projects.subtitle": "Selected work",
 "projects.title": "Projects",

 "projects.nummiox.description":
 "A full-stack personal and shared household finance app for tracking income, expenses, recurring obligations and debt repayments. It combines account-based access, a PostgreSQL data layer and a responsive bilingual interface.",
 "projects.nummiox.feature1": "Personal and shared household spaces",
 "projects.nummiox.feature2": "Income, expenses and cash-flow overview",
 "projects.nummiox.feature3": "Recurring payments and partial debt repayments",
 "projects.nummiox.feature4": "English / Russian interface",
 "projects.nummiox.feature5": "Authentication, REST API and PostgreSQL",
 "projects.nummiox.feature6": "Responsive web app and Telegram integration",
 "projects.nummiox.production": "Production App",
 "projects.nummiox.demo": "Staging Demo",
"projects.promptlab.description":
 "A practical workspace for building a reusable prompt library, testing template variables, and keeping useful AI instructions organized. Built with React and TypeScript, it combines local-first storage, collections, search, favorites, and data export into a foundation that can grow into a more powerful productivity tool.",
 "projects.promptlab.feature1": "Reusable prompt library",
 "projects.promptlab.feature2": "Variables & live preview",
 "projects.promptlab.feature3": "Collections & favorites",
 "projects.promptlab.feature4": "JSON / CSV data tools",
 "projects.promptlab.feature5": "Responsive app interface",
 "projects.promptlab.feature6": "Tested core utilities",

 "projects.lingvera.description":
 "A Telegram-first English-learning MVP built around short A1 lessons and consistent practice. Includes interactive exercises, server-side answer checking, learning progress, and scheduled vocabulary review.",
 "projects.lingvera.feature1": "30 lessons and 120 A1 exercises",
 "projects.lingvera.feature2": "Three exercise types with answer validation",
 "projects.lingvera.feature3": "Learning dashboard and progress tracking",
 "projects.lingvera.feature4": "Vocabulary review scheduling",
 "projects.lingvera.feature5": "Telegram Mini App authentication",
 "projects.lingvera.feature6": "Live bot and hosted API",
 "projects.lingvera.telegram": "Telegram Bot",

 "projects.sminex.description":
 "Responsive residential complex landing page built from a provided design. Implemented page structure, responsive layout and image optimization.",
 "projects.sminex.feature1": "Responsive layout",
 "projects.sminex.feature3": "SVG sprite",
 "projects.sminex.feature4": "Image optimization",

 "projects.notes.description":
 "Full-stack application for user registration, authentication and personal notes with server-side data storage.",
 "projects.notes.feature1": "User registration and authentication",
 "projects.notes.feature2": "JWT + Cookies",
 "projects.notes.feature3": "REST API",
 "projects.notes.feature4": "Persistent notes",

 "projects.whitemark.description":
 "Responsive contact page with an animated preloader. Company logos appear sequentially on the initial load, followed by a smooth transition to the main interface.",
 "projects.whitemark.feature1": "Animated preloader",
 "projects.whitemark.feature2": "SVG sprite",
 "projects.whitemark.feature3": "CSS animations",
 "projects.whitemark.feature4": "Responsive layout",
 "projects.whitemark.feature5": "GitHub Pages",

 "projects.wwave.description":
 "Responsive one-page website built from a provided design. Implemented the page structure, responsive layout and interactive interface elements.",
 "projects.wwave.feature1": "Responsive layout",
 "projects.wwave.feature2": "BEM",
 "projects.wwave.feature3": "SCSS",

 "projects.evcalid.description":
 "Responsive one-page website built as part of frontend layout practice. The project focuses on page structure, responsiveness and clean interface implementation.",
 "projects.evcalid.feature1": "Responsive layout",
 "projects.evcalid.feature2": "Semantic HTML",
 "projects.evcalid.feature3": "SCSS",
 "projects.evcalid.feature4": "BEM",

 "projects.lagoona.description":
 "Static one-page hotel website created for HTML/CSS layout practice. The project focuses on page structure, cards, positioning and classic layout techniques.",
 "projects.lagoona.feature1": "Semantic HTML",
 "projects.lagoona.feature2": "Flexbox",
 "projects.lagoona.feature3": "BEM",
 "projects.lagoona.feature4": "Classic layout",
 "projects.lagoona.feature5": "Non-responsive",

 "about.subtitle": "About me",
 "about.title": "Frontend Developer",
 "about.intro":
 " Frontend Developer focused on responsive interfaces, React applications, and expanding into AI-powered product development.",
 "about.text1":
 "I work with HTML5, CSS3, SCSS, JavaScript, TypeScript and React. I use BEM, SVG sprites, SVG animations, responsive design, image optimization and modern approaches to code organization.",
 "about.text2":
 "I work with Git and GitHub, turn Figma designs into working interfaces, and build full-stack projects with APIs and databases. I pay attention to performance, semantics, and maintainable code.",
 "about.text3":
 "I am expanding my practical experience with AI-powered products, including prompt design, LLM application concepts, structured outputs, and API-based workflows. I can work with English technical documentation and am actively improving my spoken English.",

 "skills.subtitle": "Technologies & tools",
 "skills.title": "Skills",
 "skills.aiTitle": "AI & LLM Applications",
 "skills.backendTitle": "Backend & APIs",

 "footer.subtitle": "Contact",
 "footer.title": "Let's work together.",
 "footer.text":
 "Open to frontend roles, full-stack projects, and opportunities to build AI-enabled web applications.",
 "footer.copyright": "© 2026 Kutelev Artem. Frontend Developer.",
 },

 ru: {
 "nav.projects": "Проекты",
 "nav.about": "Обо мне",
 "nav.skills": "Навыки",
 "nav.contacts": "Контакты",

 "hero.subtitle": "Frontend Developer",
 "hero.title": "Создаю современные<br />и адаптивные веб-интерфейсы.",
 "hero.status": "Открыт к работе",
 "hero.button": "Смотреть проекты",
 "hero.stack": "React · TypeScript · адаптивные интерфейсы · AI-продукты",

 "projects.subtitle": "Мои работы",
 "projects.title": "Проекты",

 "projects.nummiox.description":
 "Full-stack приложение для личного и семейного учёта финансов: доходы, расходы, регулярные обязательства и погашение долгов. Включает разграничение доступа, PostgreSQL и адаптивный интерфейс на русском и английском языках.",
 "projects.nummiox.feature1": "Личный и общий семейный бюджет",
 "projects.nummiox.feature2": "Доходы, расходы и движение денег",
 "projects.nummiox.feature3": "Регулярные платежи и частичное погашение долгов",
 "projects.nummiox.feature4": "Русский и английский интерфейс",
 "projects.nummiox.feature5": "Авторизация, REST API и PostgreSQL",
 "projects.nummiox.feature6": "Адаптивное веб-приложение и интеграция с Telegram",
 "projects.nummiox.production": "Рабочая версия",
 "projects.nummiox.demo": "Тестовая версия",
"projects.promptlab.description":
 "Практичное пространство для создания собственной библиотеки промптов, проверки переменных шаблонов и систематизации полезных AI-инструкций. Построено на React и TypeScript: локальное хранение, подборки, поиск, избранное и экспорт данных создают основу для дальнейшего развития в полноценный инструмент продуктивности.",
 "projects.promptlab.feature1": "Библиотека промптов",
 "projects.promptlab.feature2": "Переменные и предпросмотр",
 "projects.promptlab.feature3": "Подборки и избранное",
 "projects.promptlab.feature4": "Инструменты JSON / CSV",
 "projects.promptlab.feature5": "Адаптивный интерфейс",
 "projects.promptlab.feature6": "Тесты ключевых функций",

 "projects.lingvera.description":
 "MVP приложения для изучения английского через Telegram с короткими уроками уровня A1 и регулярной практикой. Включает интерактивные упражнения, серверную проверку ответов, отслеживание прогресса и планирование повторения слов.",
 "projects.lingvera.feature1": "30 уроков и 120 упражнений A1",
 "projects.lingvera.feature2": "Три типа упражнений и проверка ответов",
 "projects.lingvera.feature3": "Панель обучения и отслеживание прогресса",
 "projects.lingvera.feature4": "Планирование повторения слов",
 "projects.lingvera.feature5": "Авторизация Telegram Mini App",
 "projects.lingvera.feature6": "Работающий бот и размещённый API",
 "projects.lingvera.telegram": "Бот в Telegram",

 "projects.sminex.description":
 "Адаптивный лендинг жилого комплекса, сверстанный по готовому дизайну. Реализовал структуру страницы, адаптивную верстку и оптимизацию изображений.",
 "projects.sminex.feature1": "Адаптивная верстка",
 "projects.sminex.feature3": "SVG-спрайт",
 "projects.sminex.feature4": "Оптимизация изображений",

 "projects.notes.description":
 "Full-stack приложение для регистрации пользователей, авторизации и создания личных заметок с сохранением данных на сервере.",
 "projects.notes.feature1": "Регистрация и авторизация",
 "projects.notes.feature2": "JWT + Cookies",
 "projects.notes.feature3": "REST API",
 "projects.notes.feature4": "Сохранение заметок",

 "projects.whitemark.description":
 "Адаптивная страница контактов с анимационным прелоадером. При первой загрузке последовательно появляются логотипы компаний, после чего прелоадер плавно исчезает и открывается основной интерфейс.",
 "projects.whitemark.feature1": "Анимационный прелоадер",
 "projects.whitemark.feature2": "SVG-спрайт",
 "projects.whitemark.feature3": "CSS-анимации",
 "projects.whitemark.feature4": "Адаптивная верстка",
 "projects.whitemark.feature5": "GitHub Pages",

 "projects.wwave.description":
 "Адаптивный одностраничный сайт, выполненный по готовому дизайну. Реализовал структуру страницы, адаптивную верстку и интерактивные элементы интерфейса.",
 "projects.wwave.feature1": "Адаптивная верстка",
 "projects.wwave.feature2": "БЭМ",
 "projects.wwave.feature3": "SCSS",

 "projects.evcalid.description":
 "Адаптивный одностраничный сайт, выполненный в рамках практики frontend-вёрстки. Основное внимание уделено структуре страницы, адаптивности и аккуратной реализации интерфейса.",
 "projects.evcalid.feature1": "Адаптивная верстка",
 "projects.evcalid.feature2": "Семантический HTML",
 "projects.evcalid.feature3": "SCSS",
 "projects.evcalid.feature4": "БЭМ",

 "projects.lagoona.description":
 "Одностраничный статичный сайт гостиничного комплекса. Проект выполнен для практики HTML/CSS-вёрстки, работы с блоками, карточками, позиционированием и структурой страницы.",
 "projects.lagoona.feature1": "Семантический HTML",
 "projects.lagoona.feature2": "Flexbox",
 "projects.lagoona.feature3": "БЭМ",
 "projects.lagoona.feature4": "Классическая вёрстка",
 "projects.lagoona.feature5": "Без адаптивной верстки",

 "about.subtitle": "Обо мне",
 "about.title": "Frontend Developer",
 "about.intro":
 " Frontend Developer, создаю адаптивные интерфейсы и React-приложения, параллельно развиваясь в направлении AI-продуктов.",
 "about.text1":
 "Работаю с HTML5, CSS3, SCSS, JavaScript, TypeScript и React. Использую БЭМ, SVG-спрайты, SVG-анимации, адаптивную верстку, оптимизацию изображений и современные подходы к организации кода.",
 "about.text2":
 "Работаю с Git и GitHub, превращаю макеты Figma в готовые интерфейсы и создаю full-stack проекты с API и базами данных. Уделяю внимание производительности, семантике и поддерживаемости кода.",
 "about.text3":
 "Развиваю практические навыки создания AI-продуктов: проектирование промптов, основы LLM-приложений, структурированные ответы и API-сценарии. Умею работать с технической документацией на английском и продолжаю улучшать разговорный английский.",

 "skills.subtitle": "Технологии и инструменты",
 "skills.title": "Навыки",
 "skills.aiTitle": "AI и LLM-приложения",
 "skills.backendTitle": "Backend и API",

 "footer.subtitle": "Контакты",
 "footer.title": "Обсудим проект?",
 "footer.text":
 "Рассматриваю вакансии Frontend Developer, full-stack проекты и задачи по созданию веб-приложений с AI-функциями.",
 "footer.copyright": "© 2026 Kutelev Artem. Frontend Developer.",
 },
 };

 /* =========================
 Language
 ========================= */

 function updateLanguageButton(lang) {
 if (!languageToggle) {
 return;
 }

 // Keep EN and RU in fixed positions. CSS highlights the active
 // language using the document's data-lang attribute.
 languageToggle.setAttribute("aria-pressed", String(lang === "ru"));

 languageToggle.setAttribute(
 "aria-label",
 lang === "ru"
 ? "Switch language to English"
 : "Переключить язык на русский",
 );
 }

 function updateMeta(lang) {
 const description = document.querySelector('meta[name="description"]');

 const ogTitle = document.querySelector('meta[property="og:title"]');

 const ogDescription = document.querySelector(
 'meta[property="og:description"]',
 );

 if (lang === "ru") {
 document.title = "Kutelev Artem — Frontend Developer | React, TypeScript & AI Applications";

 description?.setAttribute(
 "content",
 "Портфолио Артёма Кутелева — Frontend Developer: React, TypeScript, API, full-stack проекты и развитие в AI-приложениях.",
 );

 ogTitle?.setAttribute(
 "content",
 "Kutelev Artem — Frontend Developer | React, TypeScript & AI Applications",
 );

 ogDescription?.setAttribute(
 "content",
 "Портфолио Frontend Developer — адаптивные интерфейсы, React, TypeScript, full-stack и AI-приложения.",
 );
 } else {
 document.title = "Kutelev Artem — Frontend Developer | React, TypeScript & AI Applications";

 description?.setAttribute(
 "content",
 "Portfolio of Kutelev Artem — Frontend Developer. HTML, CSS, JavaScript, TypeScript and React.",
 );

 ogTitle?.setAttribute(
 "content",
 "Kutelev Artem — Frontend Developer | React, TypeScript & AI Applications",
 );

 ogDescription?.setAttribute(
 "content",
 "Frontend portfolio featuring React, TypeScript, full-stack projects, and an expanding focus on AI-powered applications.",
 );
 }
 }

 function applyLanguage(lang) {
 const dictionary = translations[lang];

 if (!dictionary) {
 return;
 }

 document.documentElement.lang = lang;
 document.documentElement.dataset.lang = lang;

 document.querySelectorAll("[data-i18n]").forEach((element) => {
 const key = element.dataset.i18n;
 const translation = dictionary[key];

 if (translation === undefined) {
 console.warn(`Translation not found: ${key} (${lang})`);
 return;
 }

 element.innerHTML = translation;
 });

 localStorage.setItem("language", lang);

 updateLanguageButton(lang);
 updateMeta(lang);
 updateThemeButton();
 }

 /* =========================
 Theme
 ========================= */

 function updateThemeButton() {
 if (!themeToggle || !themeIcon) {
 return;
 }

 const isDark = document.documentElement.dataset.theme === "dark";

 const currentLanguage =
 document.documentElement.lang === "ru" ? "ru" : "en";

 themeIcon.textContent = isDark ? "☀" : "☾";

 themeToggle.setAttribute("aria-pressed", String(isDark));

 const labels = {
 en: {
 dark: "Switch to light theme",
 light: "Switch to dark theme",
 },

 ru: {
 dark: "Включить светлую тему",
 light: "Включить тёмную тему",
 },
 };

 themeToggle.setAttribute(
 "aria-label",
 isDark ? labels[currentLanguage].dark : labels[currentLanguage].light,
 );
 }

 /* =========================
 Initialize
 ========================= */

 const savedLanguage = localStorage.getItem("language");

 const initialLanguage = savedLanguage === "ru" ? "ru" : "en";

 applyLanguage(initialLanguage);

 updateThemeButton();

 /* =========================
 Language Toggle
 ========================= */

 if (languageToggle) {
 languageToggle.addEventListener("click", () => {
 const currentLanguage =
 document.documentElement.lang === "ru" ? "ru" : "en";

 const newLanguage = currentLanguage === "en" ? "ru" : "en";

 applyLanguage(newLanguage);
 });
 }

 /* =========================
 Theme Toggle
 ========================= */

 if (themeToggle) {
 themeToggle.addEventListener("click", () => {
 const isDark = document.documentElement.dataset.theme === "dark";

 const newTheme = isDark ? "light" : "dark";

 document.documentElement.dataset.theme = newTheme;

 localStorage.setItem("theme", newTheme);

 updateThemeButton();
 });
 }

 /* =========================
 Scroll Reveal
 ========================= */

 const reveals = document.querySelectorAll(".reveal");

 if ("IntersectionObserver" in window) {
 document.body.classList.add("reveal-enabled");

 const revealObserver = new IntersectionObserver(
 (entries, observer) => {
 entries.forEach((entry) => {
 if (!entry.isIntersecting) {
 return;
 }

 entry.target.classList.add("is-visible");

 observer.unobserve(entry.target);
 });
 },
 {
 threshold: 0.12,
 rootMargin: "0px 0px -40px 0px",
 },
 );

 reveals.forEach((element) => {
 revealObserver.observe(element);
 });
 } else {
 reveals.forEach((element) => {
 element.classList.add("is-visible");
 });
 }

 /* =========================
 Footer Link Animations
 ========================= */

 const footerAnimatedLinks = document.querySelectorAll(
 [
 ".footer__link--telegram",
 ".footer__link--email",
 ".footer__link--facebook",
 ".footer__link--whatsapp",
 ".footer__link--instagram",
 ].join(", "),
 );

 footerAnimatedLinks.forEach((link) => {
 link.addEventListener("mouseenter", () => {
 link.classList.remove("is-animating");

 void link.offsetWidth;

 link.classList.add("is-animating");
 });

 link.addEventListener("animationend", () => {
 link.classList.remove("is-animating");
 });
 });
})();

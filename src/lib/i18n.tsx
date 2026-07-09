'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'ru' | 'ky';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'ky', label: 'KG' },
];

/* ────────────────────────────────────────────────────────────
   ENGLISH — source of truth for the dictionary shape
   ──────────────────────────────────────────────────────────── */
const en = {
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    hireMe: 'Hire me',
  },

  hero: {
    topLabel: 'FRONTEND_DEVELOPER // 2026_V.1',
    available: 'AVAILABLE_FOR_HIRE',
    subtitle: 'FRONTEND DEVELOPER — BUILDING REAL PRODUCTS WITH REACT, DJANGO & NODE.JS',
    card1Label: 'ACTIVE_CODE',
    card1Text: 'Frontend dev & IT student — 7 shipped products: AI computer vision, gamified EdTech, a job marketplace and commissioned client work',
    card1Mono: '// SHIPPED_PRODUCTS • SOLO_&_TEAM • GROWING_FAST',
    card2Label: 'ECOSYSTEM_STACK',
    startCollab: 'START COLLABORATION',
    remote: 'Remote',
    worldA: 'World',
    worldB: 'wide',
    locationBase: 'LOCATION_BASE',
    city: 'BISHKEK, KG',
    online: '● Online',
  },

  about: {
    title: 'ABOUT ME',
    text: 'Frontend Developer and IT student who ships real products end-to-end. In the last year I built and deployed 7 applications — an AI kitchen-monitoring system (YOLOv8), a gamified financial-literacy platform, a student job marketplace, a spaced-repetition English trainer and commissioned client work. React on the frontend, Django and Node.js on the backend.',
    stats: {
      projects: 'PROJECTS',
      years: 'YEARS EXP',
      mainStack: 'MAIN STACK',
      openValue: 'Open',
      toHire: 'TO HIRE',
    },
    coreLabel: 'CORE_CAPABILITIES',
    stackTitle: 'Stack & Tech',
    contactMe: 'CONTACT_ME',
  },

  skills: {
    label: 'TECH_ARSENAL',
    title: 'My Arsenal',
    installDone: '✓ Installation complete — 12 packages installed',
    tabs: {
      frontend: 'Frontend',
      backend: 'Backend',
      tools: 'Tools',
      languages: 'Languages',
    },
    spoken: { kyrgyz: 'Kyrgyz', russian: 'Russian', english: 'English', native: 'native' },
  },

  projects: {
    label: 'SELECTED_WORK',
    titleA: 'Featured',
    titleB: 'Projects.',
    liveDemo: 'LIVE_DEMO',
    source: 'SOURCE',
    roles: {
      solo: 'SOLO_BUILD',
      client: 'CLIENT_WORK',
      team: 'TEAM_PROJECT',
      intern: 'INTERNSHIP',
    },
    items: {
      chef: {
        title: 'CHEF CONTROL — AI KITCHEN MONITOR',
        category: 'AI / COMPUTER VISION',
        desc: 'Real-time kitchen hygiene compliance system: a custom-trained YOLOv8 model checks that chefs wear a hat and apron, saves violation frames, sends Telegram alerts and streams results to a live dashboard over WebSocket. PDF reports, JWT auth and in-app model training included.',
      },
      jashmen: {
        title: 'JASHMEN — GAMIFIED LEARNING',
        category: 'EDTECH / GAMIFICATION',
        desc: 'Duolingo-style financial literacy platform in Kyrgyz: interactive lesson modules, XP economy, achievements, a 10-tier league leaderboard and an in-app shop. Ships with a separate admin panel and an Express content API with a draft-to-publish workflow.',
      },
      jumushtap: {
        title: 'JUMUSHTAP — JOB MARKETPLACE',
        category: 'MARKETPLACE / MOBILE',
        desc: 'Job platform for students in Kyrgyzstan: vacancy feed with search, bookmarks, employer ratings, real-time chat and passwordless phone auth. One product across web (React), mobile (Flutter) and two backends — Django REST and Node.js with Prisma.',
      },
      recall: {
        title: 'ACTIVE RECALL ENGLISH',
        category: 'EDTECH / SPACED REPETITION',
        desc: 'English vocabulary trainer built on the FSRS spaced-repetition algorithm: card decks, study and review sessions, streaks and a progress dashboard. Supabase handles auth and Postgres; typed end-to-end with TypeScript and Zod, unit-tested with Vitest.',
      },
      gallery: {
        title: 'AITBEK — PHOTOGRAPHER PORTFOLIO',
        category: 'CLIENT WORK / CUSTOM CMS',
        desc: 'Commissioned portfolio for nature photographer Aitbek Zhumadilov: a smooth-scroll gallery on Lenis with motion animations, plus a custom admin CMS — the client uploads photos straight to Vercel Blob through serverless API routes, no redeploy needed.',
      },
      attendance: {
        title: 'ATTENDANCE MARKING SYSTEM',
        category: 'UNIVERSITY SYSTEM',
        desc: 'Web system for managing student attendance and reports at university: role-based authentication with 5 user roles (admin, manager, teacher, student, parent), reporting and leave requests. Built during the SU Solution internship.',
      },
      booking: {
        title: 'SMART BOOKING SYSTEM',
        category: 'BOOKING / QUEUE',
        desc: 'Online queue and booking management system — users book dentist appointments remotely. Built the React frontend and integrated REST APIs in collaboration with backend developers.',
      },
    },
  },

  experience: {
    workLabel: 'WORK_HISTORY',
    workTitle: 'Experience',
    eduLabel: 'ACADEMIC_PATH',
    eduTitle: 'Education',
    downloadCV: 'DOWNLOAD_FULL_CV ↓',
    jobs: [
      {
        date: 'MAY 2026 — PRESENT',
        role: 'FULLSTACK DEVELOPER (FREELANCE)',
        company: 'Independent · Bishkek / Remote',
        desc: 'Designing, building and deploying complete products solo: an AI kitchen-monitoring system (YOLOv8 + Django + React), the JashMen gamified learning platform with its admin CMS, a commissioned photographer portfolio with a custom CMS on Vercel Blob, and the JumushTap job marketplace.',
      },
      {
        date: 'SEP 2025 — DEC 2025',
        role: 'FULL STACK DEVELOPER (INTERN)',
        company: 'SU Solution · Bishkek',
        desc: 'Developed a web-based Attendance Marking System for university use. Implemented student attendance tracking, reporting, and leave request features. Built REST APIs and integrated frontend with backend services.',
      },
      {
        date: 'FEB 2025 — APR 2025',
        role: 'FRONTEND DEVELOPER (TEAM PROJECT)',
        company: 'StartApp · Remote',
        desc: 'Built the frontend of a Smart Booking System using React. Implemented an online queue system allowing users to book dentist appointments remotely. Collaborated with backend developers to integrate REST APIs.',
      },
    ],
    edu: [
      {
        date: 'SEP 2024 — DEC 2025',
        degree: 'IT & BUSINESS COLLEGE',
        school: 'Salymbekov University · Bishkek',
        desc: 'IT student specialising in frontend development. Built real-world university and team-based projects including the Attendance Marking System.',
      },
      {
        date: 'JAN 2026 — APR 2026',
        degree: 'EXCHANGE PROGRAM',
        school: 'INTI International University · Malaysia',
        desc: 'Academic Mobility Program. International study experience at a top Malaysian university, broadening technical and global perspective.',
      },
    ],
  },

  contact: {
    label: 'GET_IN_TOUCH',
    lines: ["LET'S BUILD", 'THE FUTURE', 'TOGETHER'],
    startProject: 'START A PROJECT ↗',
    available: 'AVAILABLE FOR HIRE',
    socialLabel: 'SOCIAL_CONNECT',
    timeLabel: 'LOCAL_TIME',
    tzLine: 'BISHKEK, KYRGYZSTAN · UTC+6',
    footer: '© 2026 — LAUNCHED MAY 2026',
  },
};

export type Dict = typeof en;

/* ────────────────────────────────────────────────────────────
   RUSSIAN
   ──────────────────────────────────────────────────────────── */
const ru: Dict = {
  nav: {
    home: 'Главная',
    about: 'Обо мне',
    projects: 'Проекты',
    experience: 'Опыт',
    hireMe: 'Нанять меня',
  },

  hero: {
    topLabel: 'ФРОНТЕНД_РАЗРАБОТЧИК // 2026_V.1',
    available: 'ОТКРЫТ_К_РАБОТЕ',
    subtitle: 'ФРОНТЕНД-РАЗРАБОТЧИК — СОЗДАЮ РЕАЛЬНЫЕ ПРОДУКТЫ НА REACT, DJANGO И NODE.JS',
    card1Label: 'ACTIVE_CODE',
    card1Text: 'Фронтенд-разработчик и IT-студент — 7 готовых продуктов: компьютерное зрение (AI), геймифицированный EdTech, маркетплейс вакансий и клиентские проекты',
    card1Mono: '// ГОТОВЫЕ_ПРОДУКТЫ • СОЛО_И_КОМАНДА • БЫСТРЫЙ_РОСТ',
    card2Label: 'ECOSYSTEM_STACK',
    startCollab: 'НАЧАТЬ СОТРУДНИЧЕСТВО',
    remote: 'Удалённо',
    worldA: 'По всему ',
    worldB: 'миру',
    locationBase: 'ЛОКАЦИЯ',
    city: 'БИШКЕК, КР',
    online: '● Онлайн',
  },

  about: {
    title: 'ОБО МНЕ',
    text: 'Фронтенд-разработчик и IT-студент, который доводит продукты до продакшена. За последний год я создал и задеплоил 7 приложений — AI-систему мониторинга кухни (YOLOv8), геймифицированную платформу финансовой грамотности, маркетплейс вакансий для студентов, тренажёр английского с интервальным повторением и коммерческие клиентские проекты. React на фронтенде, Django и Node.js на бэкенде.',
    stats: {
      projects: 'ПРОЕКТОВ',
      years: 'ГОДА ОПЫТА',
      mainStack: 'ОСНОВНОЙ СТЕК',
      openValue: 'Открыт',
      toHire: 'К ОФФЕРАМ',
    },
    coreLabel: 'КЛЮЧЕВЫЕ_НАВЫКИ',
    stackTitle: 'Стек и технологии',
    contactMe: 'СВЯЗАТЬСЯ',
  },

  skills: {
    label: 'ТЕХ_АРСЕНАЛ',
    title: 'Мой арсенал',
    installDone: '✓ Установка завершена — 12 пакетов',
    tabs: {
      frontend: 'Фронтенд',
      backend: 'Бэкенд',
      tools: 'Инструменты',
      languages: 'Языки',
    },
    spoken: { kyrgyz: 'Кыргызский', russian: 'Русский', english: 'Английский', native: 'родной' },
  },

  projects: {
    label: 'ИЗБРАННЫЕ_РАБОТЫ',
    titleA: 'Избранные',
    titleB: 'Проекты.',
    liveDemo: 'LIVE_DEMO',
    source: 'SOURCE',
    roles: {
      solo: 'СОЛО_ПРОЕКТ',
      client: 'ЗАКАЗ_КЛИЕНТА',
      team: 'КОМАНДНЫЙ',
      intern: 'СТАЖИРОВКА',
    },
    items: {
      chef: {
        title: 'CHEF CONTROL — AI-МОНИТОРИНГ КУХНИ',
        category: 'AI / КОМПЬЮТЕРНОЕ ЗРЕНИЕ',
        desc: 'Система контроля гигиены кухни в реальном времени: дообученная модель YOLOv8 проверяет, что повар в колпаке и фартуке, сохраняет кадры нарушений, шлёт алерты в Telegram и транслирует результаты на live-дашборд через WebSocket. Плюс PDF-отчёты, JWT-авторизация и обучение модели прямо из интерфейса.',
      },
      jashmen: {
        title: 'JASHMEN — ГЕЙМИФИЦИРОВАННОЕ ОБУЧЕНИЕ',
        category: 'EDTECH / ГЕЙМИФИКАЦИЯ',
        desc: 'Платформа финансовой грамотности на кыргызском в стиле Duolingo: интерактивные модули уроков, XP-экономика, достижения, лига-рейтинг из 10 уровней и внутренний магазин. В комплекте — отдельная админ-панель и Express content-API с процессом «черновик → публикация».',
      },
      jumushtap: {
        title: 'JUMUSHTAP — МАРКЕТПЛЕЙС ВАКАНСИЙ',
        category: 'МАРКЕТПЛЕЙС / MOBILE',
        desc: 'Платформа поиска работы для студентов Кыргызстана: лента вакансий с поиском, закладки, рейтинги работодателей, чат в реальном времени и вход по номеру телефона без пароля. Один продукт на web (React), mobile (Flutter) и двух бэкендах — Django REST и Node.js + Prisma.',
      },
      recall: {
        title: 'ACTIVE RECALL ENGLISH',
        category: 'EDTECH / ИНТЕРВАЛЬНОЕ ПОВТОРЕНИЕ',
        desc: 'Тренажёр английской лексики на алгоритме интервального повторения FSRS: колоды карточек, сессии изучения и повторения, стрики и дашборд прогресса. Supabase отвечает за авторизацию и Postgres; строгая типизация TypeScript + Zod и юнит-тесты на Vitest.',
      },
      gallery: {
        title: 'AITBEK — ПОРТФОЛИО ФОТОГРАФА',
        category: 'КЛИЕНТСКИЙ ПРОЕКТ / CMS',
        desc: 'Коммерческий сайт-портфолио для фотографа природы Айтбека Жумадилова: галерея с плавным скроллом на Lenis и motion-анимациями, плюс собственная админ-CMS — клиент загружает фото напрямую в Vercel Blob через serverless API, без пересборки сайта.',
      },
      attendance: {
        title: 'СИСТЕМА УЧЁТА ПОСЕЩАЕМОСТИ',
        category: 'УНИВЕРСИТЕТСКАЯ СИСТЕМА',
        desc: 'Веб-система учёта посещаемости и отчётов для университета: ролевая авторизация на 5 ролей (админ, менеджер, преподаватель, студент, родитель), отчёты и заявки на отгул. Разработана на стажировке в SU Solution.',
      },
      booking: {
        title: 'SMART BOOKING SYSTEM',
        category: 'ЗАПИСЬ / ОЧЕРЕДИ',
        desc: 'Система онлайн-очереди и записи — пользователи удалённо записываются на приём к стоматологу. Отвечал за фронтенд на React и интеграцию REST API в связке с бэкенд-разработчиками.',
      },
    },
  },

  experience: {
    workLabel: 'ОПЫТ_РАБОТЫ',
    workTitle: 'Опыт',
    eduLabel: 'ОБРАЗОВАНИЕ',
    eduTitle: 'Образование',
    downloadCV: 'СКАЧАТЬ_CV ↓',
    jobs: [
      {
        date: 'МАЙ 2026 — СЕЙЧАС',
        role: 'FULLSTACK-РАЗРАБОТЧИК (ФРИЛАНС)',
        company: 'Независимо · Бишкек / удалённо',
        desc: 'Проектирую, разрабатываю и деплою продукты целиком: AI-система мониторинга кухни (YOLOv8 + Django + React), геймифицированная платформа JashMen с админ-CMS, заказной сайт-портфолио фотографа с CMS на Vercel Blob и маркетплейс вакансий JumushTap.',
      },
      {
        date: 'СЕН 2025 — ДЕК 2025',
        role: 'FULL STACK РАЗРАБОТЧИК (СТАЖЁР)',
        company: 'SU Solution · Бишкек',
        desc: 'Разработал веб-систему учёта посещаемости для университета. Реализовал трекинг посещаемости, отчёты и заявки на отгул. Писал REST API и интегрировал фронтенд с бэкенд-сервисами.',
      },
      {
        date: 'ФЕВ 2025 — АПР 2025',
        role: 'ФРОНТЕНД-РАЗРАБОТЧИК (КОМАНДНЫЙ ПРОЕКТ)',
        company: 'StartApp · удалённо',
        desc: 'Сделал фронтенд системы Smart Booking на React. Реализовал онлайн-очередь, позволяющую удалённо записываться к стоматологу. Интегрировал REST API вместе с бэкенд-разработчиками.',
      },
    ],
    edu: [
      {
        date: 'СЕН 2024 — ДЕК 2025',
        degree: 'КОЛЛЕДЖ IT И БИЗНЕСА',
        school: 'Salymbekov University · Бишкек',
        desc: 'IT-студент со специализацией во фронтенд-разработке. Создавал реальные университетские и командные проекты, включая систему учёта посещаемости.',
      },
      {
        date: 'ЯНВ 2026 — АПР 2026',
        degree: 'ПРОГРАММА ОБМЕНА',
        school: 'INTI International University · Малайзия',
        desc: 'Программа академической мобильности. Международный учебный опыт в одном из ведущих университетов Малайзии — расширение технического и глобального кругозора.',
      },
    ],
  },

  contact: {
    label: 'СВЯЗАТЬСЯ_СО_МНОЙ',
    lines: ['ПОСТРОИМ', 'БУДУЩЕЕ', 'ВМЕСТЕ'],
    startProject: 'НАЧАТЬ ПРОЕКТ ↗',
    available: 'ОТКРЫТ К РАБОТЕ',
    socialLabel: 'СОЦСЕТИ',
    timeLabel: 'МЕСТНОЕ_ВРЕМЯ',
    tzLine: 'БИШКЕК, КЫРГЫЗСТАН · UTC+6',
    footer: '© 2026 — ЗАПУЩЕН В МАЕ 2026',
  },
};

/* ────────────────────────────────────────────────────────────
   KYRGYZ
   ──────────────────────────────────────────────────────────── */
const ky: Dict = {
  nav: {
    home: 'Башкы',
    about: 'Мен жөнүндө',
    projects: 'Долбоорлор',
    experience: 'Тажрыйба',
    hireMe: 'Жалдоо',
  },

  hero: {
    topLabel: 'ФРОНТЕНД_ДЕВЕЛОПЕР // 2026_V.1',
    available: 'ИШКЕ_ДАЯРМЫН',
    subtitle: 'ФРОНТЕНД-ДЕВЕЛОПЕР — REACT, DJANGO ЖАНА NODE.JS МЕНЕН РЕАЛДУУ ПРОДУКТТАРДЫ КУРАМ',
    card1Label: 'ACTIVE_CODE',
    card1Text: 'Фронтенд-девелопер жана IT-студент — 7 даяр продукт: компьютердик көрүү (AI), геймификацияланган EdTech, жумуш маркетплейси жана кардар долбоорлору',
    card1Mono: '// ДАЯР_ПРОДУКТТАР • ЖЕКЕ_ЖАНА_КОМАНДА • ТЕЗ_ӨСҮҮ',
    card2Label: 'ECOSYSTEM_STACK',
    startCollab: 'КЫЗМАТТАШУУНУ БАШТОО',
    remote: 'Аралыктан',
    worldA: 'Бүт ',
    worldB: 'дүйнө',
    locationBase: 'ЖАЙГАШКАН_ЖЕР',
    city: 'БИШКЕК, КР',
    online: '● Онлайн',
  },

  about: {
    title: 'МЕН ЖӨНҮНДӨ',
    text: 'Фронтенд-девелопер жана IT-студентмин — продукттарды продакшенге чейин жеткирем. Акыркы жылда 7 колдонмо куруп, жайгаштырдым: AI ашкана мониторинг системасы (YOLOv8), геймификацияланган финансылык сабаттуулук платформасы, студенттер үчүн жумуш маркетплейси, англис тилин үйрөтүүчү тренажёр жана кардарлардын коммерциялык долбоорлору. Фронтендде React, бэкендде Django жана Node.js.',
    stats: {
      projects: 'ДОЛБООР',
      years: 'ЖЫЛ ТАЖРЫЙБА',
      mainStack: 'НЕГИЗГИ СТЕК',
      openValue: 'Ачык',
      toHire: 'ИШКЕ',
    },
    coreLabel: 'НЕГИЗГИ_КӨНДҮМДӨР',
    stackTitle: 'Стек жана технологиялар',
    contactMe: 'БАЙЛАНЫШУУ',
  },

  skills: {
    label: 'ТЕХ_АРСЕНАЛ',
    title: 'Менин арсеналым',
    installDone: '✓ Орнотуу бүттү — 12 пакет',
    tabs: {
      frontend: 'Фронтенд',
      backend: 'Бэкенд',
      tools: 'Куралдар',
      languages: 'Тилдер',
    },
    spoken: { kyrgyz: 'Кыргызча', russian: 'Орусча', english: 'Англисче', native: 'эне тили' },
  },

  projects: {
    label: 'ТАНДАЛГАН_ИШТЕР',
    titleA: 'Негизги',
    titleB: 'Долбоорлор.',
    liveDemo: 'LIVE_DEMO',
    source: 'SOURCE',
    roles: {
      solo: 'ЖЕКЕ_ДОЛБООР',
      client: 'КАРДАР_ЗАКАЗЫ',
      team: 'КОМАНДАЛЫК',
      intern: 'СТАЖИРОВКА',
    },
    items: {
      chef: {
        title: 'CHEF CONTROL — AI АШКАНА МОНИТОРИНГИ',
        category: 'AI / КОМПЬЮТЕРДИК КӨРҮҮ',
        desc: 'Ашкана гигиенасын реалдуу убакытта көзөмөлдөөчү система: атайын үйрөтүлгөн YOLOv8 модели ашпоздун калпак жана фартук кийгенин текшерет, бузуу кадрларын сактайт, Telegramга эскертүү жөнөтөт жана WebSocket аркылуу live-дашбордго берет. PDF-отчёттор, JWT жана интерфейстен модель үйрөтүү да бар.',
      },
      jashmen: {
        title: 'JASHMEN — ГЕЙМИФИКАЦИЯЛАНГАН ОКУТУУ',
        category: 'EDTECH / ГЕЙМИФИКАЦИЯ',
        desc: 'Duolingo стилиндеги кыргызча финансылык сабаттуулук платформасы: интерактивдүү сабак модулдары, XP экономикасы, жетишкендиктер, 10 деңгээлдүү лига-рейтинг жана ички дүкөн. Өзүнчө админ-панель жана «черновик → жарыялоо» процесси бар Express content-API менен.',
      },
      jumushtap: {
        title: 'JUMUSHTAP — ЖУМУШ МАРКЕТПЛЕЙСИ',
        category: 'МАРКЕТПЛЕЙС / MOBILE',
        desc: 'Кыргызстандагы студенттер үчүн жумуш издөө платформасы: издөө менен вакансия тизмеси, сактап коюу, иш берүүчүлөрдүн рейтинги, реалдуу убакыттагы чат жана сырсөзсүз телефон аркылуу кирүү. Бир продукт — web (React), mobile (Flutter) жана эки бэкенд: Django REST жана Node.js + Prisma.',
      },
      recall: {
        title: 'ACTIVE RECALL ENGLISH',
        category: 'EDTECH / ИНТЕРВАЛДЫК КАЙТАЛОО',
        desc: 'FSRS интервалдык кайталоо алгоритминдеги англис сөздүк тренажёру: карточка топтомдору, окуу жана кайталоо сессиялары, стриктер жана прогресс дашборду. Авторизация жана Postgres — Supabase аркылуу; TypeScript + Zod типтештирүү жана Vitest юнит-тесттери.',
      },
      gallery: {
        title: 'AITBEK — ФОТОГРАФ ПОРТФОЛИОСУ',
        category: 'КАРДАР ДОЛБООРУ / CMS',
        desc: 'Жаратылыш фотографы Айтбек Жумадилов үчүн заказга жасалган портфолио-сайт: Lenis жылмакай скролл жана motion-анимациялуу галерея, кошумча өздүк админ-CMS — кардар сүрөттөрдү serverless API аркылуу түз Vercel Blobго жүктөйт, сайтты кайра чогултуунун кереги жок.',
      },
      attendance: {
        title: 'КАТЫШУУНУ ЭСЕПТӨӨ СИСТЕМАСЫ',
        category: 'УНИВЕРСИТЕТ СИСТЕМАСЫ',
        desc: 'Университет үчүн студенттердин катышуусун эсепке алуу жана отчёт системасы: 5 ролдук авторизация (админ, менеджер, мугалим, студент, ата-эне), отчёттор жана уруксат сурамдары. SU Solution стажировкасында иштелип чыккан.',
      },
      booking: {
        title: 'SMART BOOKING SYSTEM',
        category: 'ЖАЗЫЛУУ / КЕЗЕК',
        desc: 'Онлайн кезек жана жазылуу системасы — колдонуучулар тиш врачка аралыктан жазылат. React фронтендин куруп, бэкенд-девелоперлор менен бирге REST API интеграцияладым.',
      },
    },
  },

  experience: {
    workLabel: 'ИШ_ТАЖРЫЙБА',
    workTitle: 'Тажрыйба',
    eduLabel: 'БИЛИМ_ЖОЛУ',
    eduTitle: 'Билим',
    downloadCV: 'CV_ЖҮКТӨП_АЛУУ ↓',
    jobs: [
      {
        date: 'МАЙ 2026 — АЗЫР',
        role: 'FULLSTACK-ДЕВЕЛОПЕР (ФРИЛАНС)',
        company: 'Өз алдынча · Бишкек / аралыктан',
        desc: 'Продукттарды толугу менен өзүм долбоорлоп, куруп, жайгаштырам: AI ашкана мониторинг системасы (YOLOv8 + Django + React), админ-CMS менен JashMen геймификацияланган платформасы, Vercel Blobдогу CMS менен фотографтын заказдык портфолио-сайты жана JumushTap жумуш маркетплейси.',
      },
      {
        date: 'СЕН 2025 — ДЕК 2025',
        role: 'FULL STACK ДЕВЕЛОПЕР (СТАЖЁР)',
        company: 'SU Solution · Бишкек',
        desc: 'Университет үчүн катышууну эсепке алуучу веб-система иштеп чыктым. Катышуу трекинги, отчёттор жана уруксат сурамдарын ишке ашырдым. REST API жазып, фронтендди бэкенд-сервистер менен бириктирдим.',
      },
      {
        date: 'ФЕВ 2025 — АПР 2025',
        role: 'ФРОНТЕНД-ДЕВЕЛОПЕР (КОМАНДАЛЫК ДОЛБООР)',
        company: 'StartApp · аралыктан',
        desc: 'Smart Booking системасынын фронтендин React менен курдум. Тиш врачка аралыктан жазылууга мүмкүндүк берген онлайн кезек системасын ишке ашырдым. Бэкенд-девелоперлор менен бирге REST API интеграцияладым.',
      },
    ],
    edu: [
      {
        date: 'СЕН 2024 — ДЕК 2025',
        degree: 'IT ЖАНА БИЗНЕС КОЛЛЕДЖИ',
        school: 'Salymbekov University · Бишкек',
        desc: 'Фронтенд-иштеп чыгууга адистешкен IT-студент. Катышууну эсептөө системасын кошо алганда, реалдуу университеттик жана командалык долбоорлорду курдум.',
      },
      {
        date: 'ЯНВ 2026 — АПР 2026',
        degree: 'АЛМАШУУ ПРОГРАММАСЫ',
        school: 'INTI International University · Малайзия',
        desc: 'Академиялык мобилдүүлүк программасы. Малайзиянын алдыңкы университетинде эл аралык окуу тажрыйбасы — техникалык жана глобалдык дүйнө таанымды кеңейтүү.',
      },
    ],
  },

  contact: {
    label: 'БАЙЛАНЫШ',
    lines: ['КЕЛЕЧЕКТИ', 'БИРГЕ', 'КУРАБЫЗ'],
    startProject: 'ДОЛБООР БАШТОО ↗',
    available: 'ИШКЕ ДАЯРМЫН',
    socialLabel: 'СОЦТАРМАКТАР',
    timeLabel: 'ЖЕРГИЛИКТҮҮ_УБАКЫТ',
    tzLine: 'БИШКЕК, КЫРГЫЗСТАН · UTC+6',
    footer: '© 2026 — МАЙ 2026-ДА ИШКЕ КИРГЕН',
  },
};

const DICTS: Record<Lang, Dict> = { en, ru, ky };

const STORAGE_KEY = 'portfolio.lang';

/* ────────────────────────────────────────────────────────────
   Context + hook
   ──────────────────────────────────────────────────────────── */
interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    // SSR renders English; the visitor's saved/browser language can only be
    // read on the client, so this one-time post-hydration switch is required.
    const apply = (next: Lang) => setLangState(next);
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'ru' || stored === 'ky') {
      apply(stored);
      return;
    }
    const nav = navigator.language.toLowerCase();
    if (nav.startsWith('ky')) apply('ky');
    else if (nav.startsWith('ru')) apply('ru');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: DICTS[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

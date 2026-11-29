// Языки сайта и все переводимые тексты интерфейса и главной страницы.
// Русский открывается по основному адресу, остальные в подпапках /kk/ и /en/.

export const locales = ['ru', 'kk', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ru';

/** Подписи в переключателе языка. */
export const localeNames: Record<Locale, { short: string; full: string; og: string }> = {
  ru: { short: 'РУ', full: 'Русский', og: 'ru_RU' },
  kk: { short: 'ҚАЗ', full: 'Қазақша', og: 'kk_KZ' },
  en: { short: 'EN', full: 'English', og: 'en_US' },
};

const ru = {
  firstName: 'Дильназ',
  lastName: 'Тюлюбаева',
  initials: 'Д.Т.',
  // Кегль имени на первом экране. Подобран под ширину фамилии.
  nameSize: 'clamp(44px, 13.5vw, 194px)',
  role: 'Архитектор',
  portfolio: 'Портфолио',

  title: 'Дильназ Тюлюбаева — архитектор',
  description:
    'Проектирую от идеи до чертежа: концепция, рабочая документация, макет. Ищу позицию помощника архитектора в бюро Алматы.',

  intro:
    'Проектирую от идеи до чертежа: концепция, рабочая документация, макет. Ищу позицию помощника архитектора в бюро Алматы.',
  about:
    'Архитектор из Алматы с образованием Satbayev University. Мне одинаково интересно придумывать образ здания и разбираться, как оно будет собрано: работаю в 3D, рисую от руки и делаю макеты.',
  facts: [
    { label: 'Образование', value: 'Satbayev University, специальность «Архитектура»' },
    { label: 'GPA', value: '3.5' },
    { label: 'Языки', value: 'Казахский, русский, английский' },
  ],
  extraSkills: ['Ручная графика', 'Макетирование', 'Моделирование в VR'],

  nav: { about: 'Обо мне', projects: 'Проекты', skills: 'Навыки', contacts: 'Контакты' },

  ui: {
    skip: 'К содержанию',
    home: 'на главную',
    sections: 'Разделы сайта',
    language: 'Язык',
    projectsButton: 'Проекты',
    contactButton: 'Связаться',
    portrait: 'портрет',
    photoPlaceholder: 'Место для фото автора',
    tagsAndYear: 'Теги и год',
    software: 'Программы',
    extra: 'Дополнительно',
    draft: 'Черновик: виден только в режиме разработки',
    coverOf: (title: string) => `Обложка проекта «${title}»`,
    allProjects: 'Все проекты',
    project: 'Проект',
    aboutProject: 'О проекте',
    year: 'Год',
    roleLabel: 'Роль',
    tags: 'Теги',
    task: 'Задача',
    solution: 'Решение',
    materials: 'Материалы',
    openLarge: 'Открыть крупно в новой вкладке',
    imagesSoon: 'Изображения готовятся',
    otherProjects: 'Другие проекты',
    prev: 'Предыдущий проект',
    next: 'Следующий проект',
    toList: 'К списку',
    notFilled: '[не заполнено]',
  },
};

type Dictionary = typeof ru;

const kk: Dictionary = {
  firstName: 'Дильназ',
  lastName: 'Тюлюбаева',
  initials: 'Д.Т.',
  nameSize: 'clamp(44px, 13.5vw, 194px)',
  role: 'Сәулетші',
  portfolio: 'Портфолио',

  title: 'Дильназ Тюлюбаева — сәулетші',
  description:
    'Идеядан сызбаға дейін жобалаймын: тұжырымдама, жұмыс құжаттамасы, макет. Алматыдағы сәулет бюросында сәулетшінің көмекшісі қызметін іздеймін.',

  intro:
    'Идеядан сызбаға дейін жобалаймын: тұжырымдама, жұмыс құжаттамасы, макет. Алматыдағы сәулет бюросында сәулетшінің көмекшісі қызметін іздеймін.',
  about:
    'Алматылық сәулетшімін, Satbayev University-де білім алдым. Маған ғимараттың бейнесін ойлап табу да, оның қалай құрастырылатынын түсіну де бірдей қызық: 3D-де жұмыс істеймін, қолмен сурет саламын және макеттер жасаймын.',
  facts: [
    { label: 'Білімі', value: 'Satbayev University, «Сәулет» мамандығы' },
    { label: 'GPA', value: '3.5' },
    { label: 'Тілдер', value: 'Қазақ, орыс, ағылшын' },
  ],
  extraSkills: ['Қол графикасы', 'Макет жасау', 'VR-да модельдеу'],

  nav: { about: 'Мен туралы', projects: 'Жобалар', skills: 'Дағдылар', contacts: 'Байланыс' },

  ui: {
    skip: 'Мазмұнға өту',
    home: 'басты бетке',
    sections: 'Сайт бөлімдері',
    language: 'Тіл',
    projectsButton: 'Жобалар',
    contactButton: 'Байланысу',
    portrait: 'портреті',
    photoPlaceholder: 'Автор фотосының орны',
    tagsAndYear: 'Тегтер мен жыл',
    software: 'Бағдарламалар',
    extra: 'Қосымша',
    draft: 'Нобай: тек әзірлеу режимінде көрінеді',
    coverOf: (title: string) => `«${title}» жобасының мұқабасы`,
    allProjects: 'Барлық жобалар',
    project: 'Жоба',
    aboutProject: 'Жоба туралы',
    year: 'Жылы',
    roleLabel: 'Рөлі',
    tags: 'Тегтер',
    task: 'Міндет',
    solution: 'Шешім',
    materials: 'Материалдар',
    openLarge: 'Жаңа қойындыда үлкейтіп ашу',
    imagesSoon: 'Суреттер дайындалуда',
    otherProjects: 'Басқа жобалар',
    prev: 'Алдыңғы жоба',
    next: 'Келесі жоба',
    toList: 'Тізімге',
    notFilled: '[толтырылмаған]',
  },
};

const en: Dictionary = {
  firstName: 'Dilnaz',
  lastName: 'Tyulyubayeva',
  initials: 'D.T.',
  // Латинская фамилия длиннее кириллической, поэтому кегль меньше.
  nameSize: 'clamp(38px, 11.4vw, 164px)',
  role: 'Architect',
  portfolio: 'Portfolio',

  title: 'Dilnaz Tyulyubayeva — architect',
  description:
    'I design from idea to drawing: concept, working documentation, physical model. Looking for an assistant architect position at an architecture practice in Almaty.',

  intro:
    'I design from idea to drawing: concept, working documentation, physical model. Looking for an assistant architect position at an architecture practice in Almaty.',
  about:
    'An architect from Almaty, educated at Satbayev University. I enjoy inventing the image of a building just as much as working out how it will be put together: I work in 3D, draw by hand and build physical models.',
  facts: [
    { label: 'Education', value: 'Satbayev University, Architecture' },
    { label: 'GPA', value: '3.5' },
    { label: 'Languages', value: 'Kazakh, Russian, English' },
  ],
  extraSkills: ['Hand drawing', 'Model making', 'VR modelling'],

  nav: { about: 'About', projects: 'Projects', skills: 'Skills', contacts: 'Contacts' },

  ui: {
    skip: 'Skip to content',
    home: 'home page',
    sections: 'Site sections',
    language: 'Language',
    projectsButton: 'Projects',
    contactButton: 'Contact',
    portrait: 'portrait',
    photoPlaceholder: 'Placeholder for the author photo',
    tagsAndYear: 'Tags and year',
    software: 'Software',
    extra: 'Additional',
    draft: 'Draft: visible in development mode only',
    coverOf: (title: string) => `Cover of the project “${title}”`,
    allProjects: 'All projects',
    project: 'Project',
    aboutProject: 'About the project',
    year: 'Year',
    roleLabel: 'Role',
    tags: 'Tags',
    task: 'Brief',
    solution: 'Solution',
    materials: 'Materials',
    openLarge: 'Open full size in a new tab',
    imagesSoon: 'Images coming soon',
    otherProjects: 'Other projects',
    prev: 'Previous project',
    next: 'Next project',
    toList: 'Back to list',
    notFilled: '[not filled in]',
  },
};

const dictionaries: Record<Locale, Dictionary> = { ru, kk, en };

export function useTranslations(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Язык из параметра маршрута: пусто для русского, иначе kk или en. */
export function localeFromParam(param: string | undefined): Locale {
  return (locales as readonly string[]).includes(param ?? '') ? (param as Locale) : defaultLocale;
}

/** Пути для getStaticPaths: русский без префикса, остальные с ним. */
export const localeParams = locales.map((locale) => ({
  locale,
  param: locale === defaultLocale ? undefined : locale,
}));

const base = () => import.meta.env.BASE_URL.replace(/\/$/, '');

/** Ссылка на страницу сайта с учётом языка и базового пути (GitHub Pages). */
export function href(path = '', locale: Locale = defaultLocale): string {
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  return `${base()}${prefix}/${path.replace(/^\//, '')}`;
}

/** Ссылка на файл из public/ (картинка превью, иконки): без языка. */
export function asset(path: string): string {
  return `${base()}/${path.replace(/^\//, '')}`;
}

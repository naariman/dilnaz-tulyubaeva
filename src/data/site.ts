// Все тексты и контакты главной страницы лежат здесь.
// Чтобы поправить формулировку или телефон, вёрстку трогать не нужно.

export const site = {
  firstName: 'Дильназ',
  lastName: 'Тюлюбаева',
  initials: 'Д.Т.',
  role: 'Архитектор',
  location: 'Алматы, Казахстан',
  city: 'Алматы',
  year: 2026,

  title: 'Дильназ Тюлюбаева — архитектор, Алматы',
  description:
    'Проектирую от идеи до чертежа: концепция, рабочая документация, макет. Ищу позицию помощника архитектора в бюро Алматы.',

  intro:
    'Проектирую от идеи до чертежа: концепция, рабочая документация, макет. Ищу позицию помощника архитектора в бюро Алматы.',

  about:
    'Архитектор с образованием Satbayev University. Мне одинаково интересно придумывать образ здания и разбираться, как оно будет собрано: работаю в 3D, рисую от руки и делаю макеты.',

  facts: [
    { label: 'Образование', value: 'Satbayev University, специальность «Архитектура»' },
    { label: 'GPA', value: '3.5' },
    { label: 'Языки', value: 'Казахский, русский, английский' },
  ],

  software: ['Revit', 'AutoCAD', 'Archicad', 'SketchUp', '3ds Max', 'Photoshop'],
  extraSkills: ['Ручная графика', 'Макетирование', 'Моделирование в VR'],

  phone: { label: '+7 708 750 32 56', href: 'tel:+77087503256' },
  whatsapp: 'https://wa.me/qr/3F5VBCBGKKSTM1',
  telegram: { handle: '@ittnnnnnm', href: 'https://t.me/ittnnnnnm' },

  nav: [
    { id: 'about', label: 'Обо мне' },
    { id: 'projects', label: 'Проекты' },
    { id: 'skills', label: 'Навыки' },
    { id: 'contacts', label: 'Контакты' },
  ],
} as const;

/** Ссылка внутри сайта с учётом базового пути (нужно для GitHub Pages). */
export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

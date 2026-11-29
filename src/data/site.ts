// Данные, которые не зависят от языка: контакты и список программ.
// Все тексты и их переводы лежат в src/i18n/index.ts.

export const site = {
  year: 2026,

  software: ['Revit', 'AutoCAD', 'Archicad', 'SketchUp', '3ds Max', 'Photoshop'],

  phone: { label: '+7 708 750 32 56', href: 'tel:+77087503256' },
  whatsapp: 'https://wa.me/qr/3F5VBCBGKKSTM1',
  telegram: { handle: '@ittnnnnnm', href: 'https://t.me/ittnnnnnm' },

  // Якоря разделов главной страницы, в порядке меню.
  sections: ['about', 'projects', 'skills', 'contacts'],
} as const;

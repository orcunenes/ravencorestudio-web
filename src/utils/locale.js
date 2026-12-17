export function l(field, lang = 'tr') {
  if (typeof field === 'string') return field
  return field[lang] ?? field.tr ?? ''
}

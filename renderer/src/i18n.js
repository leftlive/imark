// The page's interface text. English is the source: a key is the English text
// as the code writes it, and a key the table lacks shows as written.
//
// The native side chooses the language — macOS matches the person's preferred
// languages against the app's .lproj folders — and sends the table for it from
// the same Support/Localizations/<code>.json the app's own controls use. So the
// page carries no translations and knows no language list: adding a language is
// adding one file.
//
// Kept on the page's global object rather than in this module: the Live
// editor's diagram script is a bundle of its own, with its own copy of this
// file, and reads the table the editor's bundle was given.
const state = (globalThis.imarkInterface ??= { language: 'en', table: {} })

export function setLanguage(preferred = 'en', strings = null) {
  const usable = strings && typeof strings === 'object' && Object.keys(strings).length > 0
  state.language = usable ? preferred || 'en' : 'en'
  state.table = usable ? strings : {}
  if (typeof document !== 'undefined') document.documentElement.lang = state.language
}

export const currentLanguage = () => state.language

/** The locale for dates and numbers: the system's own when it speaks the
 *  interface's language (so English reads exactly as it did before any
 *  translation existed, in the reader's own regional format), the interface
 *  language when they differ. */
export function formatLocale() {
  const base = (code) => (code || '').toLowerCase().split('-')[0]
  const system = typeof navigator === 'undefined' ? '' : navigator.language
  const { language } = state
  return language === 'en' || base(system) === base(language) ? undefined : language
}

export function t(key, values = {}) {
  const template = state.table[key] ?? key
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    Object.hasOwn(values, name) ? String(values[name]) : match)
}

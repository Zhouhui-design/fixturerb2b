import type { Language, Translations } from './types'
import en from './locales/en'
import zh from './locales/zh'
import es from './locales/es'
import fr from './locales/fr'
import de from './locales/de'
import ja from './locales/ja'
import ko from './locales/ko'
import ar from './locales/ar'
import pt from './locales/pt'
import ru from './locales/ru'

export type { Language, Translations }

export const translations: Record<Language, Translations> = {
  en,
  zh,
  es,
  fr,
  de,
  ja,
  ko,
  ar,
  pt,
  ru
}

import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import en from '@/locales/en.json'
import ptBR from '@/locales/pt-BR.json'

type TranslationLeaf = string | Record<string, unknown>

type Paths<T> = T extends object
  ? {
      [K in keyof T]-?: T[K] extends TranslationLeaf
        ? `${K & string}`
        : `${K & string}.${Paths<T[K]>}`
    }[keyof T]
  : never

export type TranslationKey = Paths<typeof en>
export type SupportedLanguage = 'en' | 'pt-BR'

export const availableLanguages: SupportedLanguage[] = ['en', 'pt-BR']

const resources = {
  en: {
    translation: en,
  },
  'pt-BR': {
    translation: ptBR,
  },
} as const

const updateDocumentLanguage = (language: string) => {
  const normalizedLanguage = language?.startsWith('pt') ? 'pt-BR' : 'en'
  document.documentElement.lang = normalizedLanguage
  document.title = i18n.t('common.metadata.title')

  const descriptionTag = document.querySelector('meta[name="description"]')
  if (descriptionTag) {
    descriptionTag.setAttribute('content', i18n.t('common.metadata.description'))
  }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: availableLanguages,
    fallbackLng: 'en',
    defaultNS: 'translation',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
      lookupLocalStorage: 'portfolio-language',
      convertDetectedLanguage: (language: string | undefined) => (language?.startsWith('pt') ? 'pt-BR' : 'en'),
    },
  })

updateDocumentLanguage(i18n.resolvedLanguage ?? i18n.language)
i18n.on('languageChanged', updateDocumentLanguage)

export default i18n

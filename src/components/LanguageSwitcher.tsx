import { useTranslation } from 'react-i18next'
import { availableLanguages, type SupportedLanguage } from '@/i18n/i18n'

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const currentLanguage = (i18n.resolvedLanguage ?? 'en') as SupportedLanguage

  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-2">
      <div className="flex items-center gap-1">
        {availableLanguages.map((language) => {
          const isActive = currentLanguage === language
          const label = language === 'en' ? 'EN' : 'PT'

          return (
            <button
              key={language}
              type="button"
              onClick={() => void i18n.changeLanguage(language)}
              className={`rounded-full px-2.5 py-1 text-sm transition ${isActive ? 'bg-cyan-400/20 text-cyan-300' : 'text-slate-400 hover:text-white'}`}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

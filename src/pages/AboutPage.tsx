import { useTranslation } from 'react-i18next'

export function AboutPage() {
  const { t } = useTranslation()

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
      <h1 className="text-3xl font-semibold">{t('about.title')}</h1>
      <p className="mt-4 max-w-2xl text-slate-400">{t('about.description')}</p>
    </section>
  )
}

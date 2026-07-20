import { ArrowRight, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { usePosts } from '@/hooks/usePosts'

export function HomePage() {
  const { data: posts, isLoading, error } = usePosts()
  const { t } = useTranslation()

  const projectItems = [
    { key: 'design', label: t('home.projects.items.design') },
    { key: 'writing', label: t('home.projects.items.writing') },
    { key: 'interface', label: t('home.projects.items.interface') },
    { key: 'community', label: t('home.projects.items.community') },
  ]

  return (
    <section className="space-y-12">
      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.9fr]">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300 shadow-[0_0_40px_rgba(56,189,248,0.12)]">
            <Sparkles className="h-4 w-4" />
            {t('home.badge')}
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">{t('home.eyebrow')}</p>
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                {t('home.heroTitle')}{' '}
                <span className="bg-gradient-to-r from-fuchsia-500 via-pink-500 to-cyan-300 bg-clip-text text-transparent">{t('home.heroHighlight')}</span>.
              </h1>
            </div>
            <p className="max-w-xl text-base leading-8 text-slate-400 sm:text-lg">{t('home.heroDescription')}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button className="min-w-[170px]">{t('home.primaryCta')}</Button>
              <Button variant="outline" className="min-w-[170px] border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800">
                {t('home.secondaryCta')}
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-[0_0_80px_rgba(15,23,42,0.35)]">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{t('home.projects.eyebrow')}</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">{t('home.projects.title')}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {projectItems.map((item) => (
                <div key={item.key} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4 text-slate-300 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
                  <div className="text-sm text-cyan-300">{item.label}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{t('home.projects.description')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-[0_0_120px_rgba(56,189,248,0.08)]">
          <div className="absolute inset-x-0 top-0 h-36 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.2),_transparent_40%)]" />
          <div className="relative flex min-h-[460px] items-center justify-center rounded-[1.75rem] border border-cyan-500/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-4 shadow-[inset_0_0_70px_rgba(56,189,248,0.06)]">
            <div className="absolute inset-5 rounded-[1.75rem] border border-white/5 bg-slate-950/90 shadow-[0_0_80px_rgba(15,23,42,0.5)]" />
            <div className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-[radial-gradient(circle_at_center,_rgba(236,72,153,0.15),_transparent_35%)] p-6">
              <div className="grid h-full w-full place-items-center rounded-[1.25rem] border gap-6 border-white/10 bg-slate-950/95 p-6 backdrop-blur-sm justify-center">
                {/* <div className="flex h-full w-full flex-col items-center justify-center gap-6 rounded-[1.25rem] border border-cyan-500/10 bg-slate-900/80 p-6"> */}
                  <div className="relative mx-auto overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 shadow-[0_0_50px_rgba(236,72,153,0.18)]">
                    <img
                      src="/avatar.jpg"
                      alt={t('home.profileImageAlt')}
                      className="h-64 w-64 rounded-[2rem] object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">#confessorando</p>
                    <p className="mt-3 text-xl font-semibold text-white">{t('home.heroDescription')}</p>
                  </div>
                {/* </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 rounded-[2rem] border border-cyan-400/10 bg-slate-950/80 p-8 shadow-[0_0_80px_rgba(15,23,42,0.35)]">
        <div className="flex items-center gap-3 text-sm uppercase tracking-[0.35em] text-cyan-300/90">
          <Sparkles className="h-4 w-4" />
          {t('home.insights.title')}
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {posts?.slice(0, 3).map((post) => (
            <article key={post.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-900">
              <h3 className="text-lg font-semibold text-white">{post.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{post.body}</p>
              <div className="mt-6 flex items-center gap-2 text-cyan-300">
                <span>{t('common.actions.learnMore')}</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </article>
          ))}
          {isLoading && <p className="text-slate-400">{t('common.loading')}</p>}
          {error && <p className="text-red-400">{t('common.error')}</p>}
        </div>
      </div>
    </section>
  )
}

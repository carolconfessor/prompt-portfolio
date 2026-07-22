import { TimelineItem, type TimelineItemProps } from './TimelineItem';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const EXPERIENCES: TimelineItemProps[] = [
  {
    title: 'about.experience.items.mad.title',
    company: 'MAD - Mobile Application Defense',
    period: 'about.experience.items.mad.period', location: 'about.experience.items.mad.location',
    description: 'about.experience.items.mad.description',
    responsibilities: [
      'about.experience.items.mad.responsibilities.0', 'about.experience.items.mad.responsibilities.1',
      'about.experience.items.mad.responsibilities.2', 'about.experience.items.mad.responsibilities.3',
      'about.experience.items.mad.responsibilities.4',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'LangChain',
      'LlamaIndex',
      'LangGraph',
      'Pandas',
      'RAG',
      'MLflow',
      'Docker',
      'Event-driven Design',
    ],
    achievements: [
      'about.experience.items.mad.achievements.0', 'about.experience.items.mad.achievements.1',
      'about.experience.items.mad.achievements.2',
    ],
    isLatest: true,
    index: 0,
  },
  {
    title: 'about.experience.items.geowellex.title',
    company: 'Geowellex - Drilling and Geology Automation',
    period: 'about.experience.items.geowellex.period', location: 'about.experience.items.geowellex.location',
    description: 'about.experience.items.geowellex.description',
    responsibilities: [
      'about.experience.items.geowellex.responsibilities.0', 'about.experience.items.geowellex.responsibilities.1',
      'about.experience.items.geowellex.responsibilities.2', 'about.experience.items.geowellex.responsibilities.3',
    ],
    technologies: ['React', 'TypeScript', 'Expo', 'Vite', 'REST APIs', 'Agile'],
    achievements: [
      'about.experience.items.geowellex.achievements.0', 'about.experience.items.geowellex.achievements.1',
      'about.experience.items.geowellex.achievements.2',
    ],
    isLatest: false,
    index: 1,
  },
  {
    title: 'about.experience.items.maistodos.title',
    company: 'MaisTODOS',
    period: 'about.experience.items.maistodos.period', location: 'about.experience.items.maistodos.location',
    description: 'about.experience.items.maistodos.description',
    responsibilities: [
      'about.experience.items.maistodos.responsibilities.0', 'about.experience.items.maistodos.responsibilities.1',
      'about.experience.items.maistodos.responsibilities.2', 'about.experience.items.maistodos.responsibilities.3',
    ],
    technologies: [
      'React Native',
      'Expo',
      'Context API',
      'Axios',
      'Jest',
      'Storybook',
      'Agile',
    ],
    achievements: [
      'about.experience.items.maistodos.achievements.0', 'about.experience.items.maistodos.achievements.1',
      'about.experience.items.maistodos.achievements.2',
    ],
    isLatest: false,
    index: 2,
  },
  {
    title: 'about.experience.items.klever.title',
    company: 'Klever Wallet',
    period: 'about.experience.items.klever.period', location: 'about.experience.items.klever.location',
    description: 'about.experience.items.klever.description',
    responsibilities: [
      'about.experience.items.klever.responsibilities.0', 'about.experience.items.klever.responsibilities.1',
      'about.experience.items.klever.responsibilities.2', 'about.experience.items.klever.responsibilities.3',
    ],
    technologies: ['React Native', 'Vue.js', 'GraphQL', 'Gitflow', 'Jest', 'RTL'],
    achievements: [
      'about.experience.items.klever.achievements.0', 'about.experience.items.klever.achievements.1',
      'about.experience.items.klever.achievements.2',
    ],
    isLatest: false,
    index: 3,
  },
  {
    title: 'about.experience.items.soulphia.title',
    company: 'Soulphia',
    period: 'about.experience.items.soulphia.period', location: 'about.experience.items.soulphia.location',
    description: 'about.experience.items.soulphia.description',
    responsibilities: [
      'about.experience.items.soulphia.responsibilities.0', 'about.experience.items.soulphia.responsibilities.1',
      'about.experience.items.soulphia.responsibilities.2', 'about.experience.items.soulphia.responsibilities.3',
    ],
    technologies: ['React Native', 'Bootstrap', 'Responsive Design'],
    achievements: [
      'about.experience.items.soulphia.achievements.0', 'about.experience.items.soulphia.achievements.1',
      'about.experience.items.soulphia.achievements.2',
    ],
    isLatest: false,
    index: 4,
  },
  {
    title: 'about.experience.items.anatel.title',
    company: 'Anatel - National Telecommunications Agency',
    period: 'about.experience.items.anatel.period', location: 'about.experience.items.anatel.location',
    description: 'about.experience.items.anatel.description',
    responsibilities: [
      'about.experience.items.anatel.responsibilities.0', 'about.experience.items.anatel.responsibilities.1',
      'about.experience.items.anatel.responsibilities.2', 'about.experience.items.anatel.responsibilities.3',
    ],
    technologies: ['HTML', 'CSS', 'Bootstrap', 'Data Analysis', 'Technical Reporting'],
    achievements: [
      'about.experience.items.anatel.achievements.0', 'about.experience.items.anatel.achievements.1',
      'about.experience.items.anatel.achievements.2',
    ],
    isLatest: false,
    index: 5,
  },
];

export const ExperienceTimeline = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            {t('about.experience.title')}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            {t('about.experience.description')}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-8 sm:pl-12 md:pl-0 md:flex md:justify-center">
          {/* Timeline line */}
          <div className="absolute left-0 sm:left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 via-purple-600 to-slate-300 dark:to-slate-600" />

          {/* Timeline items - desktop layout */}
          <div className="hidden md:block w-full max-w-4xl">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={idx}
                className={`mb-12 flex gap-8 ${idx % 2 === 0 ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-1/2">
                  {idx % 2 === 0 ? (
                    <TimelineItem {...exp} title={t(exp.title)} period={t(exp.period)} location={t(exp.location)} description={t(exp.description)} responsibilities={exp.responsibilities.map((key) => t(key))} achievements={exp.achievements.map((key) => t(key))} />
                  ) : (
                    <div />
                  )}
                </div>
                <div className="w-1/2">
                  {idx % 2 !== 0 ? (
                    <TimelineItem {...exp} title={t(exp.title)} period={t(exp.period)} location={t(exp.location)} description={t(exp.description)} responsibilities={exp.responsibilities.map((key) => t(key))} achievements={exp.achievements.map((key) => t(key))} />
                  ) : (
                    <div />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Timeline items - mobile/tablet layout */}
          <div className="md:hidden w-full max-w-2xl">
            {EXPERIENCES.map((exp) => (
              <TimelineItem key={exp.index} {...exp} title={t(exp.title)} period={t(exp.period)} location={t(exp.location)} description={t(exp.description)} responsibilities={exp.responsibilities.map((key) => t(key))} achievements={exp.achievements.map((key) => t(key))} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

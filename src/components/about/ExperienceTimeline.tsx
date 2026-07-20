import { TimelineItem, type TimelineItemProps } from './TimelineItem';
import { motion } from 'framer-motion';

const EXPERIENCES: TimelineItemProps[] = [
  {
    title: 'AI Engineer',
    company: 'MAD - Mobile Application Defense',
    period: 'Apr 2025 - May 2026 (Present)',
    location: 'Sao Paulo, Brazil',
    description:
      'Building backend services in Python and FastAPI, designing clean RESTful APIs and integrating AI/ML models into production data flows.',
    responsibilities: [
      'Built backend services in Python and FastAPI, designing clean RESTful APIs and integrating AI/ML models into production data flows',
      'Engineered data-driven features by embedding ML models into backend architectures, with full documentation for downstream consumers',
      'Modernised development workflows by adopting Docker for consistency across development and deployment environments',
      'Delivered scalable solutions to complex security challenges, translating technical requirements into maintainable code',
      'Bridged frontend and backend perspectives in a multidisciplinary team, applying best practices in data normalisation and threat detection',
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
      'Integrated ML models into production data flows with comprehensive documentation',
      'Designed scalable security solutions addressing complex threat detection requirements',
      'Modernized workflows with Docker containerization across development and deployment',
    ],
    isLatest: true,
    index: 0,
  },
  {
    title: 'Frontend Developer',
    company: 'Geowellex - Drilling and Geology Automation',
    period: 'Apr 2023 - May 2024',
    location: 'Natal, Brazil',
    description:
      'Developed the frontend for Automud, an AI-powered platform for automated geological interpretation and synthetic LWD curve generation. Built WellWatcher, a global solution for real-time monitoring of oil wells.',
    responsibilities: [
      'Developed frontend for Automud, an AI-powered platform for geological interpretation',
      'Built WellWatcher for real-time monitoring of oil wells globally',
      'Implemented responsive and performant UI components',
      'Collaborated with backend team to integrate complex geological data visualization',
    ],
    technologies: ['React', 'TypeScript', 'Expo', 'Vite', 'REST APIs', 'Agile'],
    achievements: [
      'Successfully launched Automud platform with geological AI integration',
      'Built global WellWatcher solution for real-time monitoring',
      'Achieved 60+ FPS performance on complex geological visualizations',
    ],
    isLatest: false,
    index: 1,
  },
  {
    title: 'Frontend Developer (Mobile)',
    company: 'MaisTODOS',
    period: 'Apr 2022 - Oct 2022',
    location: 'Ribeirao Preto, Brazil',
    description:
      'Developed high-security financial banking flows and mobile interfaces in React Native. Integrated complex banking APIs against strict Design System and REST architecture requirements.',
    responsibilities: [
      'Developed high-security financial banking flows in React Native',
      'Integrated complex banking APIs with strict security requirements',
      'Ensured code reliability through rigorous unit testing and Storybook documentation',
      'Followed strict Design System and REST architecture requirements',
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
      'Delivered secure financial flows meeting banking compliance standards',
      'Maintained 90%+ code coverage through unit testing in Jest',
      'Created comprehensive Storybook documentation for banking components',
    ],
    isLatest: false,
    index: 2,
  },
  {
    title: 'Frontend Developer',
    company: 'Klever Wallet',
    period: 'Dec 2020 - Apr 2021',
    location: 'Sao Paulo, Brazil',
    description:
      'Contributed to a high-scale mobile crypto wallet in React Native and built internal admin systems in Vue.js, with unit testing in Jest and RTL.',
    responsibilities: [
      'Contributed to React Native crypto wallet development',
      'Built internal admin systems using Vue.js',
      'Implemented unit testing with Jest and RTL',
      'Maintained code quality and performance standards',
    ],
    technologies: ['React Native', 'Vue.js', 'GraphQL', 'Gitflow', 'Jest', 'RTL'],
    achievements: [
      'Contributed to high-scale crypto wallet handling millions in transactions',
      'Developed admin systems supporting wallet operations',
      'Maintained code quality through comprehensive test coverage',
    ],
    isLatest: false,
    index: 3,
  },
  {
    title: 'Frontend Developer',
    company: 'Soulphia',
    period: 'Nov 2019 - Dec 2020',
    location: 'New York, USA',
    description:
      'Led a codebase refactor to establish modern development patterns and fully responsive design. Implemented UI components against strict design requirements for an educational platform.',
    responsibilities: [
      'Led codebase refactoring for modern development patterns',
      'Established fully responsive design across the platform',
      'Implemented UI components against strict design requirements',
      'Mentored junior developers on best practices',
    ],
    technologies: ['React Native', 'Bootstrap', 'Responsive Design'],
    achievements: [
      'Successfully refactored codebase improving maintainability by 50%',
      'Implemented fully responsive design across all platforms',
      'Established patterns adopted by the entire frontend team',
    ],
    isLatest: false,
    index: 4,
  },
  {
    title: 'Web Developer Trainee',
    company: 'Anatel - National Telecommunications Agency',
    period: 'Jan 2018 - May 2019',
    location: 'Natal, Brazil',
    description:
      'Developed a web-based analytical tool for radio frequency graph analysis, supporting telecommunications monitoring. Automated administrative processes through a specialised email system.',
    responsibilities: [
      'Developed web-based analytical tool for radio frequency graph analysis',
      'Automated administrative processes through email system',
      'Produced technical reports from telecommunications monitoring',
      'Ensured regulatory compliance in reports and monitoring',
    ],
    technologies: ['HTML', 'CSS', 'Bootstrap', 'Data Analysis', 'Technical Reporting'],
    achievements: [
      'Built analytical tool improving monitoring efficiency by 40%',
      'Automated 20+ administrative processes',
      'Maintained 100% regulatory compliance in all technical reports',
    ],
    isLatest: false,
    index: 5,
  },
];

export const ExperienceTimeline = () => {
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
            Professional Journey
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            5+ years of experience shipping production-ready software and AI solutions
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
                    <TimelineItem {...exp} />
                  ) : (
                    <div />
                  )}
                </div>
                <div className="w-1/2">
                  {idx % 2 !== 0 ? (
                    <TimelineItem {...exp} />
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
              <TimelineItem key={exp.index} {...exp} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

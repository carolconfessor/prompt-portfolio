import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';

interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

const STATS: Stat[] = [
  {
    value: '5',
    label: 'about.stats.items.experience',
    suffix: '+',
  },
  {
    value: '6',
    label: 'about.stats.items.companies',
  },
  {
    value: '20',
    label: 'about.stats.items.technologies',
    suffix: '+',
  },
  {
    value: '3',
    label: 'about.stats.items.community',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

export const StatsSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 sm:py-32 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            {t('about.stats.title')}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            {t('about.stats.description')}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {STATS.map((stat, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-8">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-center">
                      <span className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                        {stat.value}
                      </span>
                      {stat.suffix && (
                        <span className="text-lg md:text-xl font-semibold text-slate-600 dark:text-slate-400">
                          {stat.suffix}
                        </span>
                      )}
                    </div>
                    <p className="text-sm md:text-base font-medium text-slate-600 dark:text-slate-400">
                      {t(stat.label)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

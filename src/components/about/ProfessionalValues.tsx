import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import {
  Zap,
  Brain,
  Users,
  Target,
  Shield,
  Rocket,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Value {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const VALUES: Value[] = [
  {
    title: 'about.values.items.learning.title',
    description: 'about.values.items.learning.description',
    icon: <Brain className="w-8 h-8" />,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'about.values.items.excellence.title',
    description: 'about.values.items.excellence.description',
    icon: <Zap className="w-8 h-8" />,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'about.values.items.problemSolving.title',
    description: 'about.values.items.problemSolving.description',
    icon: <Target className="w-8 h-8" />,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'about.values.items.security.title',
    description: 'about.values.items.security.description',
    icon: <Shield className="w-8 h-8" />,
    color: 'from-red-500 to-rose-500',
  },
  {
    title: 'about.values.items.collaboration.title',
    description: 'about.values.items.collaboration.description',
    icon: <Users className="w-8 h-8" />,
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'about.values.items.production.title',
    description: 'about.values.items.production.description',
    icon: <Rocket className="w-8 h-8" />,
    color: 'from-indigo-500 to-purple-500',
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export const ProfessionalValues = () => {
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
            {t('about.values.title')}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            {t('about.values.description')}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {VALUES.map((value, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-all group">
                <CardContent className="pt-6 h-full flex flex-col">
                  {/* Icon */}
                  <div
                    className={`mb-4 p-3 rounded-lg w-fit bg-gradient-to-br ${value.color} text-white group-hover:scale-110 transition-transform`}
                  >
                    {value.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {t(value.title)}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(value.description)}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

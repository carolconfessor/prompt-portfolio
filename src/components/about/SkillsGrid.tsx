import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';

interface SkillCategory {
  name: string;
  skills: string[];
  color: 'blue' | 'purple' | 'green' | 'orange' | 'pink' | 'cyan' | 'red' | 'amber';
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'about.skills.categories.frontend',
    skills: ['React', 'TypeScript', 'Vite', 'React Native', 'Expo', 'Bootstrap'],
    color: 'blue',
  },
  {
    name: 'about.skills.categories.backend',
    skills: ['Node.js', 'FastAPI', 'Python', 'REST APIs', 'GraphQL'],
    color: 'purple',
  },
  {
    name: 'about.skills.categories.ai',
    skills: ['LangChain', 'LlamaIndex', 'LangGraph', 'RAG', 'MLflow', 'Pandas'],
    color: 'pink',
  },
  {
    name: 'about.skills.categories.devops',
    skills: ['Docker', 'Gitflow', 'Event-driven Design'],
    color: 'orange',
  },
  {
    name: 'about.skills.categories.testing',
    skills: ['Jest', 'RTL', 'Storybook', 'Unit Testing'],
    color: 'green',
  },
  {
    name: 'about.skills.categories.state',
    skills: ['Context API', 'Axios'],
    color: 'cyan',
  },
  {
    name: 'about.skills.categories.security',
    skills: ['High-Security Flows', 'Compliance', 'Device Fingerprinting', 'Fraud Detection'],
    color: 'red',
  },
  {
    name: 'about.skills.categories.methodologies',
    skills: ['Agile', 'Technical Leadership', 'Responsive Design', 'Data Analysis'],
    color: 'amber',
  },
];

const colorClasses: Record<SkillCategory['color'], string> = {
  blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100 border-blue-200 dark:border-blue-800',
  purple:
    'bg-purple-100 dark:bg-purple-900/30 text-purple-900 dark:text-purple-100 border-purple-200 dark:border-purple-800',
  green:
    'bg-green-100 dark:bg-green-900/30 text-green-900 dark:text-green-100 border-green-200 dark:border-green-800',
  orange:
    'bg-orange-100 dark:bg-orange-900/30 text-orange-900 dark:text-orange-100 border-orange-200 dark:border-orange-800',
  pink: 'bg-pink-100 dark:bg-pink-900/30 text-pink-900 dark:text-pink-100 border-pink-200 dark:border-pink-800',
  cyan: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-900 dark:text-cyan-100 border-cyan-200 dark:border-cyan-800',
  red: 'bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-100 border-red-200 dark:border-red-800',
  amber:
    'bg-amber-100 dark:bg-amber-900/30 text-amber-900 dark:text-amber-100 border-amber-200 dark:border-amber-800',
};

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

export const SkillsGrid = () => {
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
            {t('about.skills.title')}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            {t('about.skills.description')}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{t(category.name)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, idx) => (
                      <Badge
                        key={idx}
                        variant="outline"
                        className={`${colorClasses[category.color]} border`}
                      >
                        {skill}
                      </Badge>
                    ))}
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

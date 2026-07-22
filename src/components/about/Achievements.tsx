import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Users, Megaphone, BookOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Achievement {
  icon: React.ReactNode;
  category: string;
  title: string;
  description: string;
  date?: string;
  tags?: string[];
}

const ACHIEVEMENTS: Achievement[] = [
  {
    icon: <Users className="w-6 h-6" />,
    category: 'about.achievements.items.community.category', title: 'about.achievements.items.community.title',
    description: 'about.achievements.items.community.description', date: 'about.achievements.items.community.date',
    tags: ['about.achievements.tags.leadership', 'about.achievements.tags.mentorship', 'about.achievements.tags.diversity'],
  },
  {
    icon: <Megaphone className="w-6 h-6" />,
    category: 'about.achievements.items.speaking.category', title: 'about.achievements.items.speaking.title',
    description: 'about.achievements.items.speaking.description', date: 'about.achievements.items.speaking.date',
    tags: ['about.achievements.tags.speaking', 'about.achievements.tags.events', 'about.achievements.tags.community'],
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    category: 'about.achievements.items.research.category', title: 'about.achievements.items.research.title',
    description: 'about.achievements.items.research.description', date: 'about.achievements.items.research.date',
    tags: ['about.achievements.tags.research', 'about.achievements.tags.innovation', 'about.achievements.tags.academic'],
  },
  {
    icon: <Award className="w-6 h-6" />,
    category: 'about.achievements.items.ai.category', title: 'about.achievements.items.ai.title',
    description: 'about.achievements.items.ai.description', date: 'about.achievements.items.ai.date',
    tags: ['about.achievements.tags.ai', 'about.achievements.tags.production', 'about.achievements.tags.engineering'],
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

export const Achievements = () => {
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
            {t('about.achievements.title')}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            {t('about.achievements.description')}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {ACHIEVEMENTS.map((achievement, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-all group">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                      {achievement.icon}
                    </div>
                    <Badge variant="outline" className="shrink-0">
                      {t(achievement.category)}
                    </Badge>
                  </div>

                  <CardTitle className="text-lg">{t(achievement.title)}</CardTitle>
                  {achievement.date && (
                    <CardDescription className="text-sm">{t(achievement.date)}</CardDescription>
                  )}
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(achievement.description)}
                  </p>

                  {achievement.tags && achievement.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {achievement.tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {t(tag)}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

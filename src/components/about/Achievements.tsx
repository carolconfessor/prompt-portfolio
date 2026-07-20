import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Users, Megaphone, BookOpen } from 'lucide-react';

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
    category: 'Community Leadership',
    title: 'Google Developer Groups & Women Techmakers Ambassador',
    description:
      'Organized technology events and mentored developers across 2023, 2024, and 2025, promoting diversity and inclusion in the tech sector.',
    date: 'Mar 2022 - Present',
    tags: ['Leadership', 'Mentorship', 'Diversity'],
  },
  {
    icon: <Megaphone className="w-6 h-6" />,
    category: 'Public Speaking',
    title: 'Tech Event Organizer',
    description:
      'Facilitated engaging technology events, sharing knowledge with the developer community and fostering collaborative learning environments.',
    date: '2023 - 2025',
    tags: ['Speaking', 'Events', 'Community'],
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    category: 'Research',
    title: 'Research Focus: M-NFT',
    description:
      'Academic research on Mirror Novelty Fashion Trade during Bachelor studies, contributing to emerging technology concepts.',
    date: '2014 - 2023',
    tags: ['Research', 'Innovation', 'Academic'],
  },
  {
    icon: <Award className="w-6 h-6" />,
    category: 'Technical Achievement',
    title: 'Production AI Systems',
    description:
      'Successfully shipped AI-driven solutions to production with RAG pipelines, LangChain integration, and MLflow deployment at MAD.',
    date: '2025 - Present',
    tags: ['AI/ML', 'Production', 'Engineering'],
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
            Achievements & Impact
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Highlights of contributions and accomplishments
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
                      {achievement.category}
                    </Badge>
                  </div>

                  <CardTitle className="text-lg">{achievement.title}</CardTitle>
                  {achievement.date && (
                    <CardDescription className="text-sm">{achievement.date}</CardDescription>
                  )}
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {achievement.description}
                  </p>

                  {achievement.tags && achievement.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {achievement.tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tag}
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

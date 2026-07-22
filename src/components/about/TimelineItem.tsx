import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Calendar, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export interface TimelineItemProps {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  isLatest?: boolean;
  index: number;
}

export const TimelineItem = ({
  title,
  company,
  period,
  location,
  description,
  responsibilities,
  technologies,
  achievements,
  isLatest = false,
  index,
}: TimelineItemProps) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-100px' }}
      className="relative pb-12 last:pb-0"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-0 -translate-x-[calc(100%+20px)] flex items-center">
        <motion.div
          animate={isLatest ? { scale: [1, 1.2, 1] } : {}}
          transition={isLatest ? { duration: 2, repeat: Infinity } : {}}
          className={`w-4 h-4 rounded-full border-4 ${
            isLatest
              ? 'bg-blue-600 border-blue-600'
              : 'bg-slate-300 dark:bg-slate-600 border-white dark:border-slate-900'
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Timeline card */}
      <Card
        className={`transition-all hover:shadow-lg ${
          isLatest
            ? 'border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20'
            : ''
        }`}
      >
        <CardHeader>
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <CardTitle className="text-xl">{title}</CardTitle>
              <CardDescription className="text-base font-semibold text-slate-700 dark:text-slate-300">
                {company}
              </CardDescription>
            </div>
            {isLatest && (
              <Badge variant="default" className="shrink-0">
                <Zap className="w-3 h-3 mr-1" />
                {t('about.experience.current')}
              </Badge>
            )}
          </div>

          {/* Period and location */}
          <div className="flex flex-col sm:flex-row gap-4 text-sm text-slate-600 dark:text-slate-400 pt-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {period}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {location}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Description */}
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{description}</p>

          {/* Responsibilities */}
          {responsibilities.length > 0 && (
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm uppercase tracking-wider">
                {t('about.experience.responsibilities')}
              </h4>
              <ul className="space-y-1">
                {responsibilities.map((resp, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-slate-600 dark:text-slate-400 flex gap-2"
                  >
                    <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Achievements */}
          {achievements.length > 0 && (
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm uppercase tracking-wider">
                {t('about.experience.achievements')}
              </h4>
              <ul className="space-y-1">
                {achievements.map((achievement, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-slate-600 dark:text-slate-400 flex gap-2"
                  >
                    <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          {technologies.length > 0 && (
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm uppercase tracking-wider">
                {t('about.experience.technologies')}
              </h4>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, BookOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface EducationItem {
  university: string;
  course: string;
  degree: string;
  period: string;
  highlights: string[];
}

const EDUCATION: EducationItem[] = [
  {
    university: 'Federal University of Rio Grande do Norte (UFRN)',
    course: 'about.education.item.course',
    degree: 'about.education.item.degree',
    period: 'about.education.item.period',
    highlights: [
      'about.education.item.highlights.0', 'about.education.item.highlights.1',
      'about.education.item.highlights.2',
    ],
  },
];

export const EducationTimeline = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 sm:py-32 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            {t('about.education.title')}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            {t('about.education.description')}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <Card className="hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        <Badge variant="default">{t(edu.degree)}</Badge>
                      </div>
                      <CardTitle className="text-xl mb-1">{t(edu.course)}</CardTitle>
                      <CardDescription className="text-base font-semibold text-slate-700 dark:text-slate-300">
                        {edu.university}
                      </CardDescription>
                    </div>
                  </div>

                  {/* Period */}
                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 pt-2">
                    <Calendar className="w-4 h-4" />
                    {t(edu.period)}
                  </div>
                </CardHeader>

                <CardContent>
                  {/* Highlights */}
                  {edu.highlights.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wider">
                        {t('about.education.highlights')}
                      </h4>
                      <ul className="space-y-2">
                        {edu.highlights.map((highlight, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-slate-600 dark:text-slate-400 flex gap-2"
                          >
                            <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                            <span>{t(highlight)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-12 max-w-3xl mx-auto"
        >
          <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t('about.education.additionalQualifications')}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{t('about.education.qualifications.portuguese')}</Badge>
                  <Badge variant="secondary">{t('about.education.qualifications.english')}</Badge>
                  <Badge variant="secondary">{t('about.education.qualifications.workPermit')}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

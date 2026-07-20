import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface CareerStage {
  title: string;
  year?: string;
  description: string;
}

const CAREER_PROGRESSION: CareerStage[] = [
  {
    title: 'Web Developer Trainee',
    year: '2018',
    description: 'Started career at Anatel',
  },
  {
    title: 'Frontend Developer',
    year: '2019',
    description: 'Scaling to complex web applications',
  },
  {
    title: 'Mobile Developer',
    year: '2020',
    description: 'Expanding to React Native ecosystem',
  },
  {
    title: 'Full Stack Developer',
    year: '2022',
    description: 'Working across frontend and backend',
  },
  {
    title: 'AI Engineer',
    year: '2025',
    description: 'Shipping AI-driven solutions to production',
  },
];

export const CareerProgress = () => {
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
            Career Evolution
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            A continuous journey of growth and learning
          </p>
        </motion.div>

        {/* Desktop layout - Horizontal */}
        <div className="hidden md:block">
          <div className="flex items-center justify-between gap-4">
            {CAREER_PROGRESSION.map((stage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
                className="flex items-center flex-1"
              >
                {/* Card */}
                <Card className="flex-1 h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      {stage.year && (
                        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                          {stage.year}
                        </p>
                      )}
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {stage.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Arrow */}
                {index < CAREER_PROGRESSION.length - 1 && (
                  <div className="flex-shrink-0 mx-2">
                    <ArrowRight className="w-6 h-6 text-slate-400 dark:text-slate-600" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet layout - Vertical */}
        <div className="md:hidden space-y-4">
          {CAREER_PROGRESSION.map((stage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    {stage.year && (
                      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                        {stage.year}
                      </p>
                    )}
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {stage.description}
                    </p>
                  </div>

                  {/* Mobile arrow */}
                  {index < CAREER_PROGRESSION.length - 1 && (
                    <div className="flex justify-center mt-4">
                      <ArrowRight className="w-6 h-6 text-slate-400 dark:text-slate-600 rotate-90" />
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

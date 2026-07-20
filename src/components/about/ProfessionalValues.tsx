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

interface Value {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const VALUES: Value[] = [
  {
    title: 'Continuous Learning',
    description:
      'Constantly evolving skills and exploring new technologies to stay at the forefront of innovation.',
    icon: <Brain className="w-8 h-8" />,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Technical Excellence',
    description:
      'Shipping clean, maintainable, and production-ready code with comprehensive testing and documentation.',
    icon: <Zap className="w-8 h-8" />,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'Problem Solving',
    description:
      'Translating complex requirements into scalable solutions that deliver real business value.',
    icon: <Target className="w-8 h-8" />,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Security First',
    description:
      'Building systems with security at the core, from frontend flows to backend architectures.',
    icon: <Shield className="w-8 h-8" />,
    color: 'from-red-500 to-rose-500',
  },
  {
    title: 'Team Collaboration',
    description:
      'Bridging disciplines and fostering inclusive tech communities through mentorship and knowledge sharing.',
    icon: <Users className="w-8 h-8" />,
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Ship to Production',
    description:
      'Driven by delivering AI-driven solutions and features that make a real impact in the market.',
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
            Professional Values
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Core principles that guide my work and decisions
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
                    {value.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {value.description}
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

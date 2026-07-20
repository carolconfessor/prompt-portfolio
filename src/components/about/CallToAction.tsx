import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, Mail, ArrowRight } from 'lucide-react';

export const CallToAction = () => {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 dark:from-blue-900 dark:via-purple-900 dark:to-pink-900" />

      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-10 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Main heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Let's Build Something Amazing Together
          </h2>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-white/90 mb-12 leading-relaxed">
            I'm always interested in hearing about new projects and opportunities. Whether you want to
            discuss tech, collaborate on exciting ideas, or just connect—let's talk.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="gap-2 bg-white text-blue-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              asChild
            >
              <a href="mailto:anny.confessor@gmail.com">
                <Mail className="w-5 h-5" />
                Contact Me
              </a>
            </Button>

            <Button
              size="lg"
            //   variant="outline"
              className="gap-2 border-white text-white hover:bg-white/10"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </Button>
          </motion.div>

          {/* Additional links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true, margin: '-100px' }}
            className="mt-12 flex items-center justify-center gap-8 flex-wrap text-white/80"
          >
            <a
              href="https://linkedin.com/in/annyconfessor"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-2 group"
            >
              LinkedIn
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-2 group"
            >
              GitHub
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

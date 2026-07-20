import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const AboutHero = () => {
  const handleDownloadCV = () => {
    // In a real scenario, this would download the CV
    console.log('Downloading CV...');
  };

  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left side - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl" />

              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-2xl">
                {/* Placeholder avatar */}
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
                  <div className="text-white text-6xl font-bold">CF</div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-800 rounded-full px-4 py-2 shadow-lg border border-slate-200 dark:border-slate-700"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  AI Engineer
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-8"
          >
            <div className="space-y-6">
              {/* Name */}
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
                  Carol Confessor
                </h1>
                <p className="text-lg sm:text-xl text-blue-600 dark:text-blue-400 font-semibold">
                  Full Stack Developer & AI Engineer
                </p>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Dublin, Ireland</span>
              </div>

              {/* Description */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                Full Stack Developer with 5+ years of experience across TypeScript, Python, and
                modern AI frameworks. Focused on shipping AI-driven solutions to production with
                technical excellence and continuous improvement.
              </p>

              {/* Contact info */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <a href="mailto:anny.confessor@gmail.com" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  <span className="font-mono text-sm">anny.confessor@gmail.com</span>
                </a>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button
                  onClick={handleDownloadCV}
                  variant="default"
                  size="lg"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </Button>

                <Button
                  asChild
                //   variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <a
                    href="https://linkedin.com/in/annyconfessor"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {/* <Linkedin className="w-4 h-4" /> */}
                    LinkedIn
                  </a>
                </Button>

                <Button
                  asChild
                //   variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {/* <Github className="w-4 h-4" /> */}
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

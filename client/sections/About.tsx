import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Code2, Zap, Globe } from 'lucide-react';

export const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <AnimatedSection
      id="about"
      className="py-20 px-6 bg-white"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2
            variants={itemVariants as any}
            className="text-5xl md:text-6xl font-bold text-slate-900 mb-12 text-center"
          >
            About Me
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants as any}>
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
                <img
                  src="/151115861.jpg"
                  alt="Pavel MBAH-NDAM"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div variants={containerVariants}>
              <motion.h3
                variants={itemVariants as any}
                className="text-3xl font-bold text-slate-900 mb-4"
              >
                Pavel MBAH-NDAM
              </motion.h3>

              <motion.p
                variants={itemVariants as any}
                className="text-lg text-slate-600 mb-6 leading-relaxed"
              >
                I'm a Full-Stack JavaScript Developer from Cameroon, passionate
                about building modern, scalable applications. With over 3 years of
                experience, I specialize in creating seamless user experiences and
                robust backend systems.
              </motion.p>

              <motion.p
                variants={itemVariants as any}
                className="text-lg text-slate-600 mb-8 leading-relaxed"
              >
                My focus is on developing products and tools that solve real
                problems for Africa. I believe in clean code, elegant design, and
                putting users first. When I'm not coding, I'm exploring new technologies,
                mentoring developers, or working on automation tools.
              </motion.p>

              <motion.div
                variants={containerVariants}
                className="space-y-4"
              >
                <motion.div
                  variants={itemVariants as any}
                  className="flex items-start gap-4"
                >
                  <Code2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Development
                    </h4>
                    <p className="text-slate-600">
                      I use React, Node.js, and building full-stack applications
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants as any}
                  className="flex items-start gap-4"
                >
                  <Zap className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Performance
                    </h4>
                    <p className="text-slate-600">
                      Building fast, responsive applications that users love
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants as any}
                  className="flex items-start gap-4"
                >
                  <Globe className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Impact
                    </h4>
                    <p className="text-slate-600">
                      Creating tools and solutions for the African tech ecosystem
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

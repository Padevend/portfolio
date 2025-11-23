import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-slate-50 px-6 py-20"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants as any} className="mb-6">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
            Welcome to my portfolio
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants as any}
          className="text-6xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight"
        >
          Hi, I'm <span className="text-blue-600">MBAH-NDAM </span> TSOMELOU <span className="text-blue-600"> Pavel</span>
        </motion.h1>

        <motion.p
          variants={itemVariants as any}
          className="text-xl md:text-2xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Full-Stack JavaScript Developer building scalable SaaS solutions
          from <span className="font-semibold text-slate-900">Cameroon</span>
        </motion.p>

        <motion.p
          variants={itemVariants as any}
          className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto"
        >
          Specializing in React, Node.js, and building tools that matter for
          Africa
        </motion.p>

        <motion.div
          variants={itemVariants as any}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
          >
            View My Work
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-300 text-slate-900 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors duration-200"
          >
            Get in Touch
          </a>
        </motion.div>

        <motion.div
          variants={itemVariants as any}
          className="flex gap-4 justify-center"
        >
          <a
            href="https://github.com/Padevend"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
            aria-label="GitHub"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://cm.linkedin.com/in/mbah-nadam-pavel-developpeur-web"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:mbpavel21@gmail.com"
            className="p-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
            aria-label="Email"
          >
            <Mail className="h-6 w-6" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

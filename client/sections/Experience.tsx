import React from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import experiences from "@/data/experiences.json"


export const Experience: React.FC = () => {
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <AnimatedSection id="experience" className="py-20 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={itemVariants as any}
            className="text-5xl md:text-6xl font-bold text-slate-900 mb-16 text-center"
          >
            Experience
          </motion.h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-blue-300 transform ms-2 md:-translate-x-1/2" />
 
            {/* Timeline items */}
            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants as any}
                  className={`relative md:grid md:grid-cols-2 gap-8 ${
                    index % 2 === 0 ? "md:text-right" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <motion.div
                    className="absolute left-0 md:left-1/2 top-4 w-4 h-4 bg-white border-4 border-blue-600 rounded-full transform -translate-x-1/2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.4 }}
                  />

                  {/* Content */}
                  <div
                    className={`ml-12 md:ml-0 ${
                      index % 2 === 0
                        ? "md:text-right md:pr-12"
                        : "md:col-start-2 md:pl-12"
                    }`}
                  >
                    <motion.div
                      className="bg-white rounded-lg p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
                      whileHover={{ y: -5 }}
                    >
                      <div className="flex flex-col md:items-end md:text-right">
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                          {experience.title}
                        </h3>
                        <p className="text-blue-600 font-semibold mb-1">
                          {experience.company}
                        </p>
                        <p className="text-sm text-slate-500 mb-4">
                          {experience.period}
                        </p>
                      </div>

                      <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                        {experience.description}
                      </p>

                      <div className="flex flex-wrap gap-2 md:justify-end">
                        {experience.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

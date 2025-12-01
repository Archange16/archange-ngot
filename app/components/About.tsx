'use client';

import { motion } from 'framer-motion';
import { Code, Cloud, Zap } from 'lucide-react';

export default function About() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            À propos de moi
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-center"
          >
            Développeur passionné, expert en solutions backend et frontend, je transforme des idées
            innovantes en applications performantes grâce à mes compétences en .NET, Java, React et
            Azure, tout en intégrant des pratiques DevOps pour garantir scalabilité et fiabilité.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <motion.div
              variants={itemVariants}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-l-4 border-blue-600 dark:border-cyan-500"
            >
              <Code className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Développement Fullstack
              </h3>
              <p className="text-gray-600">
                Expertise en .NET, React, JavaScript pour créer des applications web performantes
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-l-4 border-cyan-600 dark:border-cyan-500"
            >
              <Cloud className="w-12 h-12 text-cyan-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Architecture Cloud
              </h3>
              <p className="text-gray-600">
                Spécialisation en Azure, microservices et solutions cloud scalables
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-l-4 border-slate-600 dark:border-slate-500"
            >
              <Zap className="w-12 h-12 text-slate-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Automatisation
              </h3>
              <p className="text-gray-600">
                Mise en place de solutions d'automatisation avec outils no-code/low-code
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


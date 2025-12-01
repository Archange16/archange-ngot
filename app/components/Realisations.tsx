'use client';

import { motion } from 'framer-motion';
import { Globe, Zap, ExternalLink, Code, Workflow } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  type: 'website' | 'automation';
  technologies: string[];
  link?: string;
  icon: React.ReactNode;
}

const projects: Project[] = [
  {
    title: 'Sites Web Développés',
    description: 'Développement de sites web modernes et performants avec Next.js, React, .NET et WordPress',
    type: 'website',
    technologies: ['Next.js', 'React', '.NET', 'WordPress', 'JavaScript', 'TypeScript'],
    icon: <Globe className="w-6 h-6" />,
  },
  {
    title: 'Automatisations Pabbly',
    description: 'Mise en place de workflows automatisés pour optimiser les processus métier et gagner en productivité',
    type: 'automation',
    technologies: ['Pabbly', 'API Integration', 'Webhooks', 'Workflow Automation'],
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: 'Automatisations N8n',
    description: 'Création de pipelines d\'automatisation complexes avec N8n pour connecter différents services et systèmes',
    type: 'automation',
    technologies: ['N8n', 'Node.js', 'API Integration', 'Data Transformation'],
    icon: <Workflow className="w-6 h-6" />,
  },
  {
    title: 'Automatisations ZeroWork',
    description: 'Développement de solutions d\'automatisation no-code/low-code pour simplifier les tâches répétitives',
    type: 'automation',
    technologies: ['ZeroWork', 'No-Code', 'Low-Code', 'Process Automation'],
    icon: <Zap className="w-6 h-6" />,
  },
];

export default function Realisations() {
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
    <section id="realisations" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Réalisations
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Découvrez mes projets de développement web et d'automatisation qui ont permis d'optimiser les processus et d'améliorer la productivité
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-cyan-500 overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${
                    project.type === 'website' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-cyan-600 text-white'
                  }`}>
                    {project.icon}
                  </div>
                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-blue-600 hover:text-cyan-600 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        project.type === 'website'
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : 'bg-cyan-100 text-cyan-800 border border-cyan-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Type badge */}
                <div className="mt-4 flex items-center gap-2">
                  {project.type === 'website' ? (
                    <Code className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Zap className="w-4 h-4 text-cyan-600" />
                  )}
                  <span className={`text-sm font-semibold ${
                    project.type === 'website' ? 'text-blue-600' : 'text-cyan-600'
                  }`}>
                    {project.type === 'website' ? 'Développement Web' : 'Automatisation'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Statistics section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2"
            >
              30+
            </motion.div>
            <p className="text-gray-700 dark:text-gray-300 font-semibold">Sites Web livrés</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-lg">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: 'spring' }}
              className="text-4xl font-bold text-cyan-600 dark:text-cyan-400 mb-2"
            >
              25+
            </motion.div>
            <p className="text-gray-700 dark:text-gray-300 font-semibold">Automatisations</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, type: 'spring' }}
              className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2"
            >
              80%
            </motion.div>
            <p className="text-gray-700 dark:text-gray-300 font-semibold">Gain de temps moyen</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-lg">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="text-4xl font-bold text-cyan-600 dark:text-cyan-400 mb-2"
            >
              100%
            </motion.div>
            <p className="text-gray-700 dark:text-gray-300 font-semibold">Clients satisfaits</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


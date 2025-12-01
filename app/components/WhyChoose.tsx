'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Award, Headphones, Clock } from 'lucide-react';

const advantages = [
  {
    icon: <Award className="w-8 h-8" />,
    title: 'Expertise reconnue',
    description: 'Plus de 5 ans d\'expérience dans le développement et l\'automatisation',
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: 'Livraison rapide',
    description: 'Respect des délais avec une communication transparente tout au long du projet',
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: 'Qualité garantie',
    description: 'Code propre, testé et documenté selon les meilleures pratiques',
  },
  {
    icon: <Headphones className="w-8 h-8" />,
    title: 'Support continu',
    description: 'Accompagnement après livraison et support technique réactif',
  },
];

export default function WhyChoose() {
  return (
    <section id="why-choose" className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Pourquoi me choisir ?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {advantages.map((advantage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all text-center"
            >
              <div className="inline-flex p-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white mb-4">
                {advantage.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                {advantage.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {advantage.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2"
            >
              5+
            </motion.div>
            <p className="text-gray-700 dark:text-gray-300 font-semibold">Années d'expérience</p>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: 'spring' }}
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2"
            >
              50+
            </motion.div>
            <p className="text-gray-700 dark:text-gray-300 font-semibold">Projets réalisés</p>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, type: 'spring' }}
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2"
            >
              100%
            </motion.div>
            <p className="text-gray-700 dark:text-gray-300 font-semibold">Satisfaction client</p>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2"
            >
              24/7
            </motion.div>
            <p className="text-gray-700 dark:text-gray-300 font-semibold">Support disponible</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


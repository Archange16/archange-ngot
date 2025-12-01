'use client';

import { motion } from 'framer-motion';
import { Rocket, TrendingUp, Clock, Shield, Zap, Users } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
  color: string;
}

const services: Service[] = [
  {
    icon: <Rocket className="w-8 h-8" />,
    title: 'Développement Web sur mesure',
    description: 'Applications web modernes et performantes adaptées à vos besoins',
    benefits: [
      'Temps de chargement optimisé',
      'Interface utilisateur intuitive',
      'Compatible tous appareils',
      'Maintenance et support inclus'
    ],
    color: 'blue',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Automatisation de processus',
    description: 'Gagnez du temps et réduisez les erreurs avec des workflows automatisés',
    benefits: [
      'Réduction jusqu\'à 80% des tâches répétitives',
      'Intégration avec vos outils existants',
      'ROI mesurable dès le premier mois',
      'Formation de votre équipe incluse'
    ],
    color: 'cyan',
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: 'Optimisation & Performance',
    description: 'Améliorez les performances de vos systèmes existants',
    benefits: [
      'Audit complet gratuit',
      'Amélioration de la vitesse',
      'Réduction des coûts d\'infrastructure',
      'Rapport détaillé des optimisations'
    ],
    color: 'indigo',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Architecture Cloud Azure',
    description: 'Solutions cloud scalables et sécurisées pour votre croissance',
    benefits: [
      'Sécurité renforcée',
      'Scalabilité automatique',
      'Sauvegarde automatique',
      'Support 24/7'
    ],
    color: 'purple',
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: 'Accompagnement & Formation',
    description: 'Formation de vos équipes et accompagnement dans la transition',
    benefits: [
      'Formation personnalisée',
      'Documentation complète',
      'Support post-lancement',
      'Mises à jour régulières'
    ],
    color: 'green',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Consulting & Stratégie',
    description: 'Conseil en transformation digitale et stratégie technologique',
    benefits: [
      'Analyse de vos besoins',
      'Roadmap personnalisée',
      'Recommandations expertes',
      'Suivi régulier des objectifs'
    ],
    color: 'orange',
  },
];

const colorClasses = {
  blue: 'from-blue-600 to-blue-400',
  cyan: 'from-cyan-600 to-cyan-400',
  indigo: 'from-indigo-600 to-indigo-400',
  purple: 'from-purple-600 to-purple-400',
  green: 'from-green-600 to-green-400',
  orange: 'from-orange-600 to-orange-400',
};

const bgColorClasses = {
  blue: 'bg-blue-50 dark:bg-blue-900/20',
  cyan: 'bg-cyan-50 dark:bg-cyan-900/20',
  indigo: 'bg-indigo-50 dark:bg-indigo-900/20',
  purple: 'bg-purple-50 dark:bg-purple-900/20',
  green: 'bg-green-50 dark:bg-green-900/20',
  orange: 'bg-orange-50 dark:bg-orange-900/20',
};

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Mes Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Des solutions complètes pour transformer votre entreprise et accélérer votre croissance
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${bgColorClasses[service.color as keyof typeof bgColorClasses]} rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-opacity-50`}
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${colorClasses[service.color as keyof typeof colorClasses]} text-white mb-4`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
          >
            Discutons de votre projet
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}


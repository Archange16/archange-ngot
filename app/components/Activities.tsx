'use client';

import { motion } from 'framer-motion';
import { Users, Calendar } from 'lucide-react';

interface Activity {
  title: string;
  description: string;
  period: string;
}

const activities: Activity[] = [
  {
    title: 'Participation à l\'atelier des formations l\'Entreprenariat des jeunes Africains',
    description: 'Du 13 au 15 Décembre 2019',
    period: 'Décembre 2019',
  },
  {
    title: 'Membre du comité d\'organisation de la 1ère Edition des Doctorales UPM',
    description: 'En 2018',
    period: '2018',
  },
];

export default function Activities() {
  return (
    <section id="activities" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Activités Extra-Professionnelles
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 mb-6 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-cyan-600 dark:border-cyan-400"
            >
              <div className="flex items-start gap-4">
                <div className="bg-cyan-600 p-3 rounded-lg text-white">
                  <Users className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {activity.title}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Calendar className="w-4 h-4" />
                    <span>{activity.description}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


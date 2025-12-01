'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

const educations: Education[] = [
  {
    degree: 'Cycle d\'ingénierie en Informatique et Système d\'information',
    institution: 'Ecole de l\'ingénierie et de l\'Innovation - Université Privée de Marrakech',
    period: '2018-2022',
    location: 'Marrakech, Maroc',
  },
  {
    degree: 'Classes préparatoires intégrées',
    institution: 'Ecole de l\'ingénierie et de l\'Innovation - Université Privée de Marrakech',
    period: '2018-2022',
    location: 'Marrakech, Maroc',
  },
  {
    degree: 'Baccalauréat Technique (F3)',
    institution: 'Lycée Technique industriel du 1er Mai',
    period: '2015-2016',
    location: 'Brazzaville, Congo',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Formations
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {educations.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 rounded-lg p-6 mb-6 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-blue-600 dark:border-cyan-500"
            >
              <div className="flex items-start gap-4">
                <div className="bg-blue-600 p-3 rounded-lg text-white">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-blue-600 font-semibold mb-3">
                    {edu.institution}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{edu.location}</span>
                    </div>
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


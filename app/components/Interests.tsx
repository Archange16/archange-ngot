'use client';

import { motion } from 'framer-motion';
import { Activity, Plane, Book } from 'lucide-react';

interface InterestCategory {
  title: string;
  icon: React.ReactNode;
  items: string[];
}

const interests: InterestCategory[] = [
  {
    title: 'Sports',
    icon: <Activity className="w-6 h-6" />,
    items: ['Football', 'Basketball'],
  },
  {
    title: 'Voyages',
    icon: <Plane className="w-6 h-6" />,
    items: ['Gabon', 'RDC', 'Maroc', 'RCA'],
  },
  {
    title: 'Loisirs',
    icon: <Book className="w-6 h-6" />,
    items: ['Lecture', 'Musique', 'Cinéma'],
  },
];

export default function Interests() {
  return (
    <section id="interests" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Centres d'intérêt
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          {interests.map((interest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="bg-blue-600 p-4 rounded-full text-white">
                  {interest.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                {interest.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-2">
                {interest.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


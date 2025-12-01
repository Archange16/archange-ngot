'use client';

import { motion } from 'framer-motion';
import { Globe, Languages as LanguagesIcon } from 'lucide-react';

interface Language {
  name: string;
  level: string;
  percentage: number;
}

const languages: Language[] = [
  { name: 'Français', level: 'Courant', percentage: 100 },
  { name: 'Anglais', level: 'Intermédiaire', percentage: 70 },
];

export default function Languages() {
  return (
    <section id="languages" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Langues
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {languages.map((lang, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <LanguagesIcon className="w-5 h-5 text-blue-600" />
                  <span className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {lang.name}
                  </span>
                </div>
                <span className="text-gray-600 dark:text-gray-300 font-medium">{lang.level}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


'use client';

import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  skills: string[];
  credentialId?: string;
  logo?: string;
}

const certifications: Certification[] = [
  {
    title: 'Azure : Configurer et gérer Microsoft Entra ID',
    issuer: 'LinkedIn',
    date: 'Juil. 2024',
    skills: ['Microsoft Azure', 'Azure Active Directory', 'Administration du cloud'],
  },
  {
    title: 'L\'essentiel d\'OpenAI et des modèles de langage GPT (2023)',
    issuer: 'LinkedIn',
    date: 'Juil. 2024',
    skills: ['ChatGPT', 'IA générative'],
  },
  {
    title: 'L\'essentiel de GitHub',
    issuer: 'LinkedIn',
    date: 'Juil. 2024',
    skills: ['GitHub'],
  },
  {
    title: 'ASP.NET : Niveau avancé',
    issuer: 'LinkedIn',
    date: 'Juin 2024',
    skills: ['ASP.NET'],
  },
  {
    title: 'Green Digital Skills Certificate',
    issuer: 'INCO Academy',
    date: 'Mai 2024',
    skills: ['Compétences numériques durables'],
    credentialId: '6700863297VS',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Licences et Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Certifications professionnelles validant mon expertise technique et mon engagement envers l'excellence
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-blue-600 dark:border-cyan-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg text-white">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                        {cert.title}
                      </h3>
                      <p className="text-blue-600 dark:text-cyan-400 font-semibold">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mb-4">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Date de délivrance : {cert.date}</span>
                </div>

                {cert.credentialId && (
                  <div className="mb-4 p-2 bg-slate-100 dark:bg-slate-700 rounded text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Identifiant : </span>
                    <span className="font-mono text-blue-600 dark:text-cyan-400">{cert.credentialId}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12 text-gray-600 dark:text-gray-400 text-sm"
        >
          <p>Toutes les certifications peuvent être vérifiées sur LinkedIn</p>
        </motion.div>
      </div>
    </section>
  );
}


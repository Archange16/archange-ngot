'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

interface Experience {
  company: string;
  position: string;
  period: string;
  location: string;
  type: string;
  description: string[];
  technologies: string[];
}

const experiences: Experience[] = [
  {
    company: 'Jak company',
    position: 'Responsable de projet informatique & automatisation',
    period: 'Déc. 2024 - Aujourd\'hui',
    location: 'Télétravail · À distance',
    type: 'CDD',
    description: [
      'Piloter le développement fullstack d\'applications web avec JavaScript (Next.js), .NET et WordPress',
      'Mettre en place des solutions d\'automatisation via des outils no-code/low-code comme Pabbly, ZeroWork, N8n...',
      'Optimiser les processus internes pour gagner en productivité et en efficacité',
      'Coordonner les projets digitaux et les intégrations techniques pour soutenir la croissance de l\'entreprise',
    ],
    technologies: ['Next.js', '.NET', 'WordPress', 'Pabbly', 'ZeroWork', 'N8n'],
  },
  {
    company: 'A House Guru',
    position: 'Développeur back-end',
    period: 'Mars 2024 - Nov. 2024',
    location: 'Casablanca-Settat, Maroc · Hybride',
    type: 'Freelance',
    description: [
      'Concevoir, développer et déployer des solutions backend utilisant les technologies .NET',
      'Développer et maintenir une architecture microservices sur la plateforme cloud Azure',
      'Concevoir et implémenter des API RESTful pour une intégration transparente avec les applications frontend',
      'Optimiser les systèmes backend pour la scalabilité, la fiabilité et la performance',
      'Mettre en œuvre des pratiques DevOps pour l\'intégration et le déploiement continus (CI/CD)',
    ],
    technologies: ['ASP.NET Core', 'Azure Cosmos DB', 'Microservices', 'Azure Active Directory', 'Redis', 'Microsoft Azure'],
  },
  {
    company: 'M2Asoft',
    position: 'Ingénieur logiciel',
    period: 'Mai 2023 - Déc. 2023',
    location: 'Casablanca-Settat, Maroc · Sur site',
    type: 'Temps plein',
    description: [
      'Développement Front-End Blazor (MudBlazor)',
      'Analyse Technique du système et Développement Back-End',
      'Développement des nouvelles fonctionnalités',
      'Test et débogage',
    ],
    technologies: ['SQL Server Management Studio', 'MongoDB', 'Mudblazor', '.NET Core', 'PostgreSQL', 'Microsoft SQL Server', 'Blazor'],
  },
  {
    company: 'Shared System',
    position: 'Ingénieur développement logiciels',
    period: 'Mai 2022 - Avr. 2023',
    location: 'Casablanca, Casablanca-Settat, Maroc',
    type: 'Temps plein',
    description: [
      'Création d\'interface graphique',
      'Maintenance logicielle : correction d\'anomalie, traitement des incidents de production',
      'Développement des nouvelles fonctionnalités',
      'Conception et implémentation d\'interfaces web performantes',
      'Test et débogage',
    ],
    technologies: ['C#', 'Framework Ionic', 'jQuery', 'Angular', '.NET framework'],
  },
  {
    company: 'Groupe DMV',
    position: 'Stagiaire Développement d\'une application web, iOS et Android',
    period: 'Févr. 2022 - Avr. 2022',
    location: 'Montréal, Québec, Canada · À distance',
    type: 'Stage',
    description: [
      'Intégrer une équipe, apprendre à développer des branches',
      'Tester le code et l\'intégrer dans le déploiement',
    ],
    technologies: ['Linux', 'MySQL', 'Git', 'Test Driven Development', 'GitLab', 'Framework Ionic', 'Vue.js', 'Docker', 'Laravel'],
  },
  {
    company: 'Fectelec',
    position: 'Stagiaire en informatique',
    period: 'Juin 2021 - Sept. 2021',
    location: 'Maroc · À distance',
    type: 'Stage',
    description: [
      'Réalisation d\'une application desktop de gestion des fournitures',
      'Études, Analyse et conception de l\'application',
    ],
    technologies: ['C#', 'SQL Server'],
  },
  {
    company: 'Codesysteme',
    position: 'Développeur web',
    period: 'Janv. 2020 - Déc. 2020',
    location: 'Marrakesh-Safi, Maroc · À distance',
    type: 'Temps partiel',
    description: [
      'Création d\'une agence web en ligne',
    ],
    technologies: [],
  },
  {
    company: 'Tenmar',
    position: 'Stage de fin d\'année',
    period: 'Juin 2019 - Sept. 2019',
    location: 'Marrakesh-Safi, Maroc',
    type: 'Stage',
    description: [
      'Réalisation d\'une application de gestion des fournitures avec le langage de programmation C#',
    ],
    technologies: ['C#'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Expériences Professionnelles
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-cyan-500 to-blue-600"></div>

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative mb-12 pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>

                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-blue-600 dark:border-cyan-500">
                  <div className="flex flex-wrap items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                        {exp.position}
                      </h3>
                      <div className="flex items-center gap-2 text-blue-600 font-semibold mb-2">
                        <Briefcase className="w-5 h-5" />
                        <span>{exp.company}</span>
                        <span className="text-gray-500">· {exp.type}</span>
                      </div>
                    </div>
                  </div>

                    <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-300 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="text-base leading-relaxed">
                        {desc}
                      </li>
                    ))}
                  </ul>

                  {exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


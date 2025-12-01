'use client';

import { motion } from 'framer-motion';
import { Database, Code2, Cloud, Wrench, Palette, Shield } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Langages de programmation',
    icon: <Code2 className="w-6 h-6" />,
    skills: ['C#', 'Java', 'PHP', 'JavaScript', 'Langage C', 'SCILAB', 'Script Bash'],
    color: 'blue',
  },
  {
    title: 'Frameworks et Technologies',
    icon: <Code2 className="w-6 h-6" />,
    skills: ['ASP.NET', 'ASP.NET Core', 'JEE', 'Node.js', 'Laravel', 'React.js', 'Angular', 'Next.js', 'Blazor', 'MudBlazor'],
    color: 'cyan',
  },
  {
    title: 'Bases de données',
    icon: <Database className="w-6 h-6" />,
    skills: ['MySQL', 'Microsoft SQL Server', 'Oracle', 'SQLite', 'PostgreSQL', 'MongoDB', 'Cosmos DB'],
    color: 'indigo',
  },
  {
    title: 'Services Cloud et API',
    icon: <Cloud className="w-6 h-6" />,
    skills: ['API Management Service', 'Azure Key Vault', 'Blob Storage', 'Table Storage', 'Queues', 'Serverless Architecture', 'Azure Functions', 'Web App', 'Function App'],
    color: 'blue',
  },
  {
    title: 'Conteneurisation et Orchestration',
    icon: <Wrench className="w-6 h-6" />,
    skills: ['Docker', 'Kubernetes'],
    color: 'slate',
  },
  {
    title: 'Sécurité et Gestion des Identités',
    icon: <Shield className="w-6 h-6" />,
    skills: ['Okta', 'Azure AD B2C'],
    color: 'green',
  },
  {
    title: 'CMS et e-Commerce',
    icon: <Palette className="w-6 h-6" />,
    skills: ['WordPress', 'Prestashop'],
    color: 'purple',
  },
  {
    title: 'Outils de Versionnement',
    icon: <Wrench className="w-6 h-6" />,
    skills: ['Git', 'GitHub', 'Bitbucket', 'GitLab'],
    color: 'gray',
  },
  {
    title: 'Architecture Logicielle',
    icon: <Code2 className="w-6 h-6" />,
    skills: ['Clean Architecture', 'Architecture microservices'],
    color: 'blue',
  },
  {
    title: 'Caching et Log Management',
    icon: <Database className="w-6 h-6" />,
    skills: ['Redis Insight', 'LazyCache', 'Serilog'],
    color: 'red',
  },
  {
    title: 'Bibliothèques et Outils de Test',
    icon: <Wrench className="w-6 h-6" />,
    skills: ['MSTest', 'xUnit', 'Moq', 'FluentAssertions'],
    color: 'orange',
  },
];

const colorClasses: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-800 border-blue-600',
  cyan: 'bg-cyan-100 text-cyan-800 border-cyan-600',
  indigo: 'bg-indigo-100 text-indigo-800 border-indigo-600',
  slate: 'bg-slate-100 text-slate-800 border-slate-600',
  green: 'bg-green-100 text-green-800 border-green-600',
  purple: 'bg-purple-100 text-purple-800 border-purple-600',
  gray: 'bg-gray-100 text-gray-800 border-gray-600',
  red: 'bg-red-100 text-red-800 border-red-600',
  orange: 'bg-orange-100 text-orange-800 border-orange-600',
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Compétences Techniques
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-blue-600 dark:border-cyan-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-blue-600">{category.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + i * 0.05 }}
                    className={`px-3 py-1 rounded-full text-sm font-medium border ${colorClasses[category.color]}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


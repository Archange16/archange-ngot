'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Facebook, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Contact
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Envoyez-moi un message</h3>
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;
              const formData = new FormData(form);
              const email = formData.get('email') as string;
              const subject = formData.get('subject') as string;
              const message = formData.get('message') as string;
              window.location.href = `mailto:asathoud16@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Email: ${email}\n\n${message}`)}`;
            }}>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Votre email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Sujet"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Votre message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 resize-none"
                ></textarea>
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Envoyer le message
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-6"
          >
            <motion.a
              href="mailto:asathoud16@gmail.com"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-md rounded-lg p-6 hover:bg-white/20 transition-all border border-white/20"
            >
              <Mail className="w-8 h-8 text-cyan-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-gray-300">asathoud16@gmail.com</p>
            </motion.a>

            <motion.a
              href="tel:+212659871468"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-md rounded-lg p-6 hover:bg-white/20 transition-all border border-white/20"
            >
              <Phone className="w-8 h-8 text-cyan-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Téléphone</h3>
              <p className="text-gray-300">+212 659 87 14 68</p>
            </motion.a>

            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20"
            >
              <MapPin className="w-8 h-8 text-cyan-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Localisation</h3>
              <p className="text-gray-300">Casablanca - Maroc</p>
            </motion.div>

            <motion.div
              className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20"
            >
              <h3 className="text-xl font-semibold mb-4 text-center">Réseaux sociaux</h3>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <motion.a
                  href="https://www.linkedin.com/in/virguenol-archange-sathoud-ngot-0a48b0184/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-8 h-8" />
                </motion.a>
                <motion.a
                  href="https://github.com/Archange16"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                  title="GitHub"
                >
                  <Github className="w-8 h-8" />
                </motion.a>
                <motion.a
                  href="https://web.facebook.com/archange.sathoud.7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                  title="Facebook"
                >
                  <Facebook className="w-8 h-8" />
                </motion.a>
                <motion.a
                  href="https://x.com/virguenol"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                  title="Twitter/X"
                >
                  <Twitter className="w-8 h-8" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12 text-gray-400"
        >
          <p>© 2024 Virguenol Archange SATHOUD NGOT. Tous droits réservés.</p>
        </motion.div>
      </div>
    </section>
  );
}


import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: '💼' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'Facebook', icon: '📘' },
  ];

  const footerLinks = {
    produit: ['Fonctionnalités', 'Tarifs', 'Documentation'],
    entreprise: ['À propos', 'Blog', 'Carrières'],
    support: ['Contact', 'FAQ', 'Assistance'],
    legal: ['Mentions légales', 'CGU', 'Confidentialité'],
  };

  return (
    <footer className="bg-gradient-to-b from-[#000000] to-[#1a1a1a] text-gray-300 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#C62828] to-[#0D47A1] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-white font-bold text-xl">
                AiMoove <span className="text-[#C62828]">PRO</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Solution SaaS B2B révolutionnaire pour le secteur automobile.
              Propulsée par l'intelligence artificielle.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#C62828] transition-colors duration-300 text-lg"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
            >
              <h3 className="text-white font-semibold mb-4 capitalize">
                {category === 'legal' ? 'Légal' : category}
              </h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#C62828' }}
                      className="block text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm"
        >
          <p>
            © {new Date().getFullYear()} AiMoove PRO. Tous droits réservés.
            Soutenu par la région Auvergne-Rhône-Alpes.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

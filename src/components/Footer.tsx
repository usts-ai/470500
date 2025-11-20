import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: '📘', label: 'Facebook' },
    { icon: '📷', label: 'Instagram' },
    { icon: '🐦', label: 'Twitter' },
    { icon: '💼', label: 'LinkedIn' },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="bg-white/80 backdrop-blur-md border-t border-gray-200 py-6 sm:py-8 mt-8 sm:mt-12 pb-20 sm:pb-8"
    >
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-4 sm:gap-6">
            {socialLinks.map((link, index) => (
              <motion.button
                key={index}
                type="button"
                className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-lg sm:text-xl shadow-lg"
                whileHover={{ scale: 1.2, rotate: 360 }}
                whileTap={{ scale: 0.9 }}
                title={link.label}
              >
                {link.icon}
              </motion.button>
            ))}
          </div>
          <div className="text-center text-xs sm:text-sm text-gray-600 space-y-1">
            <p>© 2024 MonApp. Tous droits réservés.</p>
            <div className="flex flex-wrap gap-2 sm:gap-4 justify-center mt-2">
              <button type="button" className="hover:text-blue-600 transition-colors cursor-pointer">Mentions légales</button>
              <span className="hidden sm:inline">•</span>
              <button type="button" className="hover:text-blue-600 transition-colors cursor-pointer">Confidentialité</button>
              <span className="hidden sm:inline">•</span>
              <button type="button" className="hover:text-blue-600 transition-colors cursor-pointer">CGU</button>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;

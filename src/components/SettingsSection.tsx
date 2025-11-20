import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SettingsSection: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(true);

  const settings = [
    {
      icon: '🔔',
      title: 'Notifications push',
      description: 'Recevoir des notifications en temps réel',
      value: notifications,
      onChange: setNotifications,
    },
    {
      icon: '🌙',
      title: 'Mode sombre',
      description: 'Activer le thème sombre',
      value: darkMode,
      onChange: setDarkMode,
    },
    {
      icon: '🔐',
      title: 'Authentification biométrique',
      description: 'Utiliser l\'empreinte ou le visage',
      value: biometric,
      onChange: setBiometric,
    },
  ];

  const menuItems = [
    { icon: '👤', title: 'Compte', subtitle: 'Gérer mon compte' },
    { icon: '🔒', title: 'Sécurité', subtitle: 'Mot de passe et sécurité' },
    { icon: '💳', title: 'Moyens de paiement', subtitle: 'Cartes et portefeuille' },
    { icon: '🌍', title: 'Langue', subtitle: 'Français' },
    { icon: '❓', title: 'Aide et support', subtitle: 'FAQ et contact' },
    { icon: '📄', title: 'Mentions légales', subtitle: 'CGU et confidentialité' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-4"
      >
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Paramètres
        </h2>
      </motion.div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800">Préférences</h3>
        {settings.map((setting, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-2xl">
                  {setting.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{setting.title}</h4>
                  <p className="text-xs text-gray-500">{setting.description}</p>
                </div>
              </div>
              <motion.button
                onClick={() => setting.onChange(!setting.value)}
                className={`relative w-14 h-8 rounded-full ${
                  setting.value ? 'bg-blue-600' : 'bg-gray-300'
                } transition-colors`}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div
                  className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md"
                  animate={{ x: setting.value ? 24 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-800">Menu</h3>
        {menuItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">
                {item.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">{item.title}</h4>
                <p className="text-xs text-gray-500">{item.subtitle}</p>
              </div>
              <span className="text-gray-400">›</span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        className="w-full bg-red-500 text-white py-4 rounded-2xl font-semibold shadow-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Se déconnecter
      </motion.button>
    </div>
  );
};

export default SettingsSection;

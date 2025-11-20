import React from 'react';
import { motion } from 'framer-motion';

const HomeSection: React.FC = () => {
  const features = [
    {
      icon: '🔐',
      title: 'Authentification sécurisée',
      description: 'Connexion via email et réseaux sociaux',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '🔔',
      title: 'Notifications push',
      description: 'Restez informé en temps réel',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '💬',
      title: 'Chat en direct',
      description: 'Support client disponible 24/7',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const stats = [
    { label: 'Utilisateurs actifs', value: '12.5K', trend: '+15%' },
    { label: 'Transactions', value: '8.2K', trend: '+23%' },
    { label: 'Satisfaction', value: '98%', trend: '+2%' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-4 sm:py-6"
      >
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-2">
          Bienvenue sur MonApp
        </h2>
        <p className="text-sm sm:text-base text-gray-600">Votre expérience mobile optimale</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500 p-6 text-white shadow-2xl"
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-2">Votre tableau de bord</h3>
          <p className="text-blue-100 mb-4">Gérez tout depuis un seul endroit</p>
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-4 sm:mt-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-2 sm:p-3 text-center"
              >
                <div className="text-lg sm:text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-blue-100 mt-1">{stat.label}</div>
                <div className="text-xs text-green-300 mt-1">{stat.trend}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800">Fonctionnalités principales</h3>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100"
          >
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl shadow-lg`}>
                {feature.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 mb-1">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl p-6 text-white shadow-xl"
      >
        <h3 className="text-xl font-bold mb-2">Nouvelle fonctionnalité disponible !</h3>
        <p className="text-cyan-100 mb-4">Découvrez notre nouveau système de chat en direct</p>
        <motion.button
          className="bg-white text-blue-600 px-6 py-2 rounded-xl font-semibold shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          En savoir plus
        </motion.button>
      </motion.div>
    </div>
  );
};

export default HomeSection;

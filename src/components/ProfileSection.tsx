import React from 'react';
import { motion } from 'framer-motion';

const ProfileSection: React.FC = () => {
  const userInfo = {
    name: 'Marie Dupont',
    email: 'marie.dupont@example.com',
    phone: '+33 6 12 34 56 78',
    joinDate: '15 janvier 2024',
  };

  const profileStats = [
    { label: 'Transactions', value: '42', icon: '💳' },
    { label: 'Points', value: '1,250', icon: '⭐' },
    { label: 'Badges', value: '8', icon: '🏆' },
  ];

  const badges = [
    { name: 'Premier pas', icon: '🎯', color: 'bg-yellow-400' },
    { name: 'Explorateur', icon: '🗺️', color: 'bg-blue-400' },
    { name: 'Social', icon: '👥', color: 'bg-green-400' },
    { name: 'Expert', icon: '💎', color: 'bg-purple-400' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-4"
      >
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Mon Profil
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100"
      >
        <div className="flex flex-col items-center mb-6">
          <motion.div
            className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl text-white font-bold shadow-lg mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            MD
          </motion.div>
          <h3 className="text-2xl font-bold text-gray-800">{userInfo.name}</h3>
          <p className="text-gray-500 text-sm mt-1">Membre depuis {userInfo.joinDate}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <span className="text-xl">📧</span>
            <div className="flex-1">
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-sm font-medium text-gray-800">{userInfo.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <span className="text-xl">📱</span>
            <div className="flex-1">
              <p className="text-xs text-gray-500">Téléphone</p>
              <p className="text-sm font-medium text-gray-800">{userInfo.phone}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-3 gap-4">
        {profileStats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl p-4 text-center shadow-lg border border-gray-100"
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
      >
        <h3 className="text-xl font-bold text-gray-800 mb-4">Mes badges</h3>
        <div className="grid grid-cols-4 gap-3">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className={`${badge.color} rounded-2xl p-4 text-center shadow-md`}
            >
              <div className="text-3xl mb-2">{badge.icon}</div>
              <div className="text-xs font-semibold text-white">{badge.name}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.button
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl font-semibold shadow-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Modifier mon profil
      </motion.button>
    </div>
  );
};

export default ProfileSection;

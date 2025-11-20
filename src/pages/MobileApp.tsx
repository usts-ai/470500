import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import HomeSection from '../components/HomeSection';
import ProfileSection from '../components/ProfileSection';
import TransactionsSection from '../components/TransactionsSection';
import SettingsSection from '../components/SettingsSection';
import Footer from '../components/Footer';

const MobileApp: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');

  const sections = [
    { id: 'home', label: 'Accueil', icon: '🏠' },
    { id: 'profile', label: 'Profil', icon: '👤' },
    { id: 'transactions', label: 'Transactions', icon: '💳' },
    { id: 'settings', label: 'Paramètres', icon: '⚙️' },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeSection />;
      case 'profile':
        return <ProfileSection />;
      case 'transactions':
        return <TransactionsSection />;
      case 'settings':
        return <SettingsSection />;
      default:
        return <HomeSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <main className="container mx-auto px-4 py-6 sm:py-8 pb-20 sm:pb-24 max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-200 shadow-lg z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-around items-center py-3">
            {sections.map((section) => (
              <motion.button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`relative flex flex-col items-center gap-1 px-2 sm:px-4 py-2 rounded-xl transition-all ${
                  activeSection === section.id
                    ? 'text-blue-600'
                    : 'text-gray-500'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-xl sm:text-2xl">{section.icon}</span>
                <span className="text-xs font-medium">{section.label}</span>
                {activeSection === section.id && (
                  <motion.div
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-blue-600 rounded-full"
                    layoutId="activeIndicator"
                    initial={false}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </nav>

      <Footer />
    </div>
  );
};

export default MobileApp;

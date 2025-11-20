import React from 'react';
import { motion } from 'framer-motion';

const TransactionsSection: React.FC = () => {
  const transactions = [
    {
      id: 1,
      title: 'Achat en ligne',
      amount: '-45.99 €',
      date: 'Aujourd\'hui',
      icon: '🛒',
      color: 'text-red-500',
      bgColor: 'bg-red-50',
    },
    {
      id: 2,
      title: 'Remboursement',
      amount: '+29.50 €',
      date: 'Hier',
      icon: '💸',
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      id: 3,
      title: 'Abonnement',
      amount: '-9.99 €',
      date: '15 mars',
      icon: '📱',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      id: 4,
      title: 'Virement reçu',
      amount: '+150.00 €',
      date: '14 mars',
      icon: '💰',
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      id: 5,
      title: 'Paiement restaurant',
      amount: '-32.50 €',
      date: '13 mars',
      icon: '🍽️',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
  ];

  const summary = {
    total: '1,245.32 €',
    thisMonth: '+523.50 €',
    transactions: '42',
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-4"
      >
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Mes Transactions
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-6 text-white shadow-2xl"
      >
        <div className="mb-4">
          <p className="text-blue-100 text-sm">Solde total</p>
          <p className="text-3xl sm:text-4xl font-bold mt-1">{summary.total}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:gap-4 mt-4 sm:mt-6">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2 sm:p-3">
            <p className="text-xs text-blue-100">Ce mois</p>
            <p className="text-base sm:text-lg font-bold text-green-300">{summary.thisMonth}</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2 sm:p-3">
            <p className="text-xs text-blue-100">Transactions</p>
            <p className="text-base sm:text-lg font-bold">{summary.transactions}</p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-3">
        <h3 className="text-xl font-bold text-gray-800">Historique récent</h3>
        {transactions.map((transaction, index) => (
          <motion.div
            key={transaction.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.05 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${transaction.bgColor} rounded-xl flex items-center justify-center text-2xl`}>
                {transaction.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">{transaction.title}</h4>
                <p className="text-xs text-gray-500">{transaction.date}</p>
              </div>
              <div className={`text-lg font-bold ${transaction.color}`}>
                {transaction.amount}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl font-semibold shadow-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Voir tout l'historique
      </motion.button>
    </div>
  );
};

export default TransactionsSection;

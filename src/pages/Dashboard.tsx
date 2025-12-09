import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MarketData {
  vehicle: string;
  price: number;
  trend: 'up' | 'down';
  change: number;
  image: string;
}

interface ValuationData {
  plate: string;
  model: string;
  estimatedValue: number;
  marketValue: number;
  margin: number;
  confidence: number;
}

const Dashboard: React.FC = () => {
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [valuationData, setValuationData] = useState<ValuationData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [stats, setStats] = useState({
    totalVehicles: 1247,
    avgPrice: 28500,
    marketTrend: '+12.5%',
    activeUsers: 342,
  });

  useEffect(() => {
    const mockMarketData: MarketData[] = [
      {
        vehicle: 'Peugeot 308',
        price: 18500,
        trend: 'up',
        change: 3.2,
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0ad6?w=400&h=300&fit=crop&q=80',
      },
      {
        vehicle: 'Renault Clio',
        price: 15200,
        trend: 'down',
        change: -1.8,
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0ad6?w=400&h=300&fit=crop&q=80',
      },
      {
        vehicle: 'Citroën C3',
        price: 14200,
        trend: 'up',
        change: 2.5,
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0ad6?w=400&h=300&fit=crop&q=80',
      },
      {
        vehicle: 'Volkswagen Golf',
        price: 22100,
        trend: 'up',
        change: 4.1,
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0ad6?w=400&h=300&fit=crop&q=80',
      },
    ];
    setMarketData(mockMarketData);

    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        totalVehicles: prev.totalVehicles + Math.floor(Math.random() * 3),
        avgPrice: prev.avgPrice + Math.floor(Math.random() * 100 - 50),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleImageUpload = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setValuationData({
        plate: 'AB-123-CD',
        model: 'Peugeot 308',
        estimatedValue: 18500,
        marketValue: 19200,
        margin: 700,
        confidence: 94,
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: string;
    color: string;
    delay?: number;
  }> = ({ title, value, icon, color, delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-xl border border-gray-700"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center text-2xl`}>
          {icon}
        </div>
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </motion.div>
      </div>
      <h3 className="text-gray-400 text-sm mb-2">{title}</h3>
      <p className="text-white text-2xl font-bold">{value}</p>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#000000] via-[#0a0a0a] to-[#000000] pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Dashboard <span className="text-[#C62828]">Intelligent</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Analyse de marché en temps réel et valorisation IA
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Véhicules analysés"
            value={stats.totalVehicles.toLocaleString()}
            icon="🚗"
            color="bg-gradient-to-br from-[#C62828] to-[#8B0000]"
            delay={0.1}
          />
          <StatCard
            title="Prix moyen"
            value={`${stats.avgPrice.toLocaleString()} €`}
            icon="💰"
            color="bg-gradient-to-br from-[#0D47A1] to-[#0277BD]"
            delay={0.2}
          />
          <StatCard
            title="Tendance marché"
            value={stats.marketTrend}
            icon="📈"
            color="bg-gradient-to-br from-[#4CAF50] to-[#2E7D32]"
            delay={0.3}
          />
          <StatCard
            title="Utilisateurs actifs"
            value={stats.activeUsers}
            icon="👥"
            color="bg-gradient-to-br from-[#7B1FA2] to-[#6A1B9A]"
            delay={0.4}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="lg:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 sm:p-8 shadow-xl border border-gray-700"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="mr-3">📊</span> Analyse de Marché en Temps Réel
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {marketData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-[#C62828] transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image}
                      alt={item.vehicle}
                      className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-white font-semibold mb-1">{item.vehicle}</h3>
                      <p className="text-gray-300 text-lg font-bold">
                        {item.price.toLocaleString()} €
                      </p>
                      <div className="flex items-center mt-1">
                        <span
                          className={`text-sm ${
                            item.trend === 'up' ? 'text-green-400' : 'text-red-400'
                          }`}
                        >
                          {item.trend === 'up' ? '↑' : '↓'} {Math.abs(item.change)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 sm:p-8 shadow-xl border border-gray-700"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="mr-3">🔍</span> Reconnaissance Visuelle
            </h2>
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800 rounded-lg p-6 border-2 border-dashed border-gray-600 text-center cursor-pointer"
                onClick={handleImageUpload}
              >
                <AnimatePresence mode="wait">
                  {isAnalyzing ? (
                    <motion.div
                      key="analyzing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-16 h-16 border-4 border-[#C62828] border-t-transparent rounded-full mx-auto"
                      />
                      <p className="text-white">Analyse en cours...</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="upload"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="text-5xl mb-4">📷</div>
                      <p className="text-gray-300 mb-2">Cliquez pour analyser</p>
                      <p className="text-gray-500 text-sm">Plaque ou véhicule</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {valuationData && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-br from-[#0D47A1] to-[#0277BD] rounded-lg p-4 space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Plaque:</span>
                    <span className="text-white font-bold">{valuationData.plate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Modèle:</span>
                    <span className="text-white font-bold">{valuationData.model}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Valeur estimée:</span>
                    <span className="text-white font-bold text-xl">
                      {valuationData.estimatedValue.toLocaleString()} €
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Marge:</span>
                    <span className="text-green-400 font-bold">
                      +{valuationData.margin.toLocaleString()} €
                    </span>
                  </div>
                  <div className="pt-2 border-t border-blue-400">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Confiance:</span>
                      <span className="text-white font-bold">{valuationData.confidence}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${valuationData.confidence}%` }}
                        transition={{ duration: 1 }}
                        className="bg-green-400 h-2 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 sm:p-8 shadow-xl border border-gray-700"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <span className="mr-3">💹</span> Interface Trader Interactive
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-[#C62828] to-[#8B0000] rounded-lg p-6 text-white"
            >
              <h3 className="text-lg font-semibold mb-2">Valeur Marché</h3>
              <p className="text-3xl font-bold mb-2">28 500 €</p>
              <p className="text-sm opacity-90">+2.3% ce mois</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-[#0D47A1] to-[#0277BD] rounded-lg p-6 text-white"
            >
              <h3 className="text-lg font-semibold mb-2">Volume Échangé</h3>
              <p className="text-3xl font-bold mb-2">1 247</p>
              <p className="text-sm opacity-90">+15% cette semaine</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] rounded-lg p-6 text-white"
            >
              <h3 className="text-lg font-semibold mb-2">Marge Moyenne</h3>
              <p className="text-3xl font-bold mb-2">1 850 €</p>
              <p className="text-sm opacity-90">+8.7% ce trimestre</p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 sm:p-8 shadow-xl border border-gray-700"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <span className="mr-3">📈</span> Graphique de Performance
          </h2>
          <div className="h-64 bg-gray-800 rounded-lg p-4 flex items-end justify-around gap-2">
            {[65, 72, 58, 80, 75, 88, 92, 85, 78, 95].map((height, index) => (
              <motion.div
                key={index}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: 0.9 + index * 0.05, duration: 0.5 }}
                whileHover={{ scale: 1.1, opacity: 0.8 }}
                className="flex-1 bg-gradient-to-t from-[#C62828] to-[#0D47A1] rounded-t-lg min-h-[20px] cursor-pointer"
              />
            ))}
          </div>
          <div className="flex justify-around mt-4 text-gray-400 text-sm">
            {['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct'].map(
              (month) => (
                <span key={month}>{month}</span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;

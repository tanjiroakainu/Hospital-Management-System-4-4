import React, { useState, useEffect } from 'react';
import { getActiveHealthTips, getHealthTipsByCategory } from '../../utils/healthTipsStorage';
import { HealthTip } from '../../types';

const CATEGORIES = ['General Health', 'Nutrition', 'Exercise', 'Mental Health', 'Prevention', 'Wellness'];

const HealthTips: React.FC = () => {
  const [tips, setTips] = useState<HealthTip[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    loadTips();
  }, [selectedCategory]);

  const loadTips = () => {
    if (selectedCategory === 'all') {
      setTips(getActiveHealthTips());
    } else {
      setTips(getHealthTipsByCategory(selectedCategory));
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <h2 className="text-white mb-8 text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Health Tips & Articles</h2>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 sm:px-4 py-2 sm:py-2.5 touch-target rounded-lg whitespace-nowrap transition-all ${
            selectedCategory === 'all'
              ? 'bg-gradient-to-r from-red-500 to-red-700 text-white shadow-lg'
              : 'bg-black/20 backdrop-blur-sm text-white hover:bg-red-900/40'
          }`}
        >
          All Categories
        </button>
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 sm:px-4 py-2 sm:py-2.5 touch-target rounded-lg whitespace-nowrap transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-red-500 to-red-700 text-white shadow-lg'
                : 'bg-black/20 backdrop-blur-sm text-white hover:bg-red-900/40'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tips.map(tip => (
          <div key={tip.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-shadow transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-white text-xl font-bold mb-2">{tip.title}</h3>
                <span className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded-full text-xs font-semibold">
                  {tip.category}
                </span>
              </div>
            </div>
            <p className="text-white leading-relaxed mb-4">{tip.content}</p>
            <p className="text-sm text-white">
              Published: {new Date(tip.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
        {tips.length === 0 && (
          <div className="col-span-full text-center py-12 text-white">
            <p>No health tips available in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthTips;

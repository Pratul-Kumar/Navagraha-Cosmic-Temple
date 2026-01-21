import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DeityGridCard = ({ deity, index, onDeityClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ 
        scale: 1.05,
        zIndex: 10,
      }}
      onClick={() => onDeityClick?.(deity)}
      className="glass-card rounded-xl p-6 cursor-pointer relative overflow-hidden group"
    >
      {/* Hover Glow */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at center, ${deity.color.replace('text-', 'rgb(')}, transparent)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="text-5xl mb-4"
        >
          {deity.icon}
        </motion.div>

        {/* Category Badge */}
        <div className="inline-block px-3 py-1 rounded-full bg-cosmic-black bg-opacity-50 mb-3">
          <span className="text-xs text-temple-silver">{deity.category}</span>
        </div>

        {/* Name */}
        <h4 className={`text-2xl font-cinzel font-bold ${deity.color} mb-2`}>
          {deity.name}
        </h4>

        {/* Role */}
        <p className="text-sm text-temple-gold mb-3 italic">
          {deity.role}
        </p>

        {/* Description */}
        <p className="text-xs text-gray-400 leading-relaxed">
          {deity.desc}
        </p>

        {/* Bottom Border */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05 + 0.3 }}
          style={{
            background: `linear-gradient(90deg, transparent, ${deity.color.replace('text-', 'rgb(')}, transparent)`,
            opacity: 0.5
          }}
        />
      </div>
    </motion.div>
  );
};

const VedicDeitiesSection = ({ deities, categories, onDeityClick }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredDeities = selectedCategory === 'All' 
    ? deities 
    : deities.filter(d => d.category === selectedCategory);

  return (
    <section className="relative py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold text-temple-gold mb-4">
            Vedic & Puranic Deities
          </h2>
          <p className="text-xl text-temple-silver italic">
            The Divine Cosmic Council
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-temple-gold" />
            <div className="w-2 h-2 rounded-full bg-temple-gold" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-temple-gold" />
          </div>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-cinzel transition-all ${
                selectedCategory === category
                  ? 'bg-temple-gold text-cosmic-black shadow-lg shadow-temple-gold/50'
                  : 'glass-card text-temple-silver hover:text-temple-gold'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Deity Count */}
        <motion.p
          layout
          className="text-center text-temple-silver text-sm mb-8"
        >
          Showing {filteredDeities.length} {filteredDeities.length === 1 ? 'deity' : 'deities'}
        </motion.p>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredDeities.map((deity, index) => (
              <DeityGridCard
                key={deity.id}
                deity={deity}
                index={index}
                onDeityClick={onDeityClick}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default VedicDeitiesSection;

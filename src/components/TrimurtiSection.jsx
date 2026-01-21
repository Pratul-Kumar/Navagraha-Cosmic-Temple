import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TrimurtiPillar = ({ deity, index, isExpanded, onHover, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 100 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        width: isExpanded ? '60%' : '33.333%',
        filter: isExpanded ? 'brightness(1)' : 'brightness(0.6)'
      }}
      transition={{ 
        layout: { duration: 0.5, ease: "easeInOut" },
        opacity: { delay: index * 0.2, duration: 0.8 }
      }}
      onHoverStart={() => onHover(deity.id)}
      onHoverEnd={() => onHover(null)}
      onClick={() => onClick(deity)}
      className="relative h-screen cursor-pointer overflow-hidden"
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-b ${deity.bgGradient}`} />

      {/* Glow Effect */}
      <motion.div
        animate={{
          opacity: isExpanded ? [0.3, 0.6, 0.3] : [0.1, 0.2, 0.1],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at center, ${deity.glowColor}, transparent 70%)`
        }}
      />

      {/* Content Container */}
      <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
        {/* Symbol */}
        <motion.div
          animate={{
            scale: isExpanded ? [1, 1.15, 1] : 1,
            rotate: isExpanded ? [0, 360] : 0
          }}
          transition={{
            duration: isExpanded ? 20 : 0,
            repeat: isExpanded ? Infinity : 0,
            ease: "linear"
          }}
          className="text-8xl mb-8"
        >
          {deity.symbol}
        </motion.div>

        {/* Name */}
        <motion.h2 
          className={`text-5xl md:text-7xl font-cinzel font-bold ${deity.color} mb-4`}
          animate={{
            textShadow: isExpanded ? [
              `0 0 20px ${deity.glowColor}`,
              `0 0 40px ${deity.glowColor}`,
              `0 0 20px ${deity.glowColor}`
            ] : 'none'
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {deity.name}
        </motion.h2>

        {/* Title */}
        <p className="text-xl md:text-2xl text-temple-gold font-cinzel mb-6">
          {deity.title}
        </p>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="max-w-2xl"
            >
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                {deity.desc}
              </p>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="glass-card rounded-lg p-4">
                  <p className="text-temple-silver mb-1">Abode</p>
                  <p className={`font-semibold ${deity.color}`}>{deity.abode}</p>
                </div>
                <div className="glass-card rounded-lg p-4">
                  <p className="text-temple-silver mb-1">Consort</p>
                  <p className={`font-semibold ${deity.color}`}>{deity.consort}</p>
                </div>
                <div className="glass-card rounded-lg p-4">
                  <p className="text-temple-silver mb-1">Element</p>
                  <p className={`font-semibold ${deity.color}`}>{deity.element}</p>
                </div>
                <div className="glass-card rounded-lg p-4">
                  <p className="text-temple-silver mb-1">Role</p>
                  <p className={`font-semibold ${deity.color}`}>
                    {deity.title.replace('The ', '')}
                  </p>
                </div>
              </div>

              <p className="text-temple-silver text-xs mt-6 italic">
                Click to explore in detail
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapsed Hint */}
        {!isExpanded && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            className="text-sm text-temple-silver italic mt-4"
          >
            Hover to expand
          </motion.p>
        )}
      </div>

      {/* Decorative Border */}
      <motion.div
        className="absolute top-0 left-0 bottom-0 w-1"
        style={{ backgroundColor: deity.glowColor }}
        animate={{
          opacity: [0.3, 1, 0.3],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
};

const TrimurtiSection = ({ trimurti, onDeityClick }) => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="relative min-h-screen flex flex-col md:flex-row">
      {trimurti.map((deity, index) => (
        <TrimurtiPillar
          key={deity.id}
          deity={deity}
          index={index}
          isExpanded={hoveredId === deity.id}
          onHover={setHoveredId}
          onClick={onDeityClick}
        />
      ))}
    </section>
  );
};

export default TrimurtiSection;

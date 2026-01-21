import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const UniversalDeityModal = ({ deity, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!deity) return null;

  // Determine deity type and render accordingly
  const isTrimurtiOrTridevi = deity.consort || deity.abode;
  const isAvatar = deity.form;
  const isVedicDeity = deity.category;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black bg-opacity-90 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 50 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-4xl w-full glass-card rounded-3xl p-8 md:p-12 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-temple-gold hover:text-white transition-colors text-3xl font-bold hover:bg-temple-gold hover:bg-opacity-20 rounded-full z-10"
            aria-label="Close"
          >
            ×
          </button>

          {/* Icon/Symbol */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-8xl md:text-9xl text-center mb-6"
          >
            {deity.symbol || deity.icon}
          </motion.div>

          {/* Name */}
          <h2 className={`text-4xl md:text-6xl font-cinzel font-bold text-center mb-3 ${deity.color || 'text-temple-gold'}`}>
            {deity.name}
          </h2>

          {/* Title/Role */}
          <p className="text-xl md:text-2xl text-temple-gold font-cinzel text-center mb-8">
            {deity.title || deity.role || deity.form}
          </p>

          {/* Description */}
          <div className="bg-black bg-opacity-30 rounded-2xl p-6 md:p-8 mb-8 border border-temple-gold border-opacity-20">
            <p className="text-base md:text-lg text-gray-300 leading-relaxed text-center">
              {deity.desc}
            </p>
          </div>

          {/* Trimurti/Tridevi Details */}
          {isTrimurtiOrTridevi && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {deity.abode && (
                <div className="glass-card rounded-xl p-4 text-center">
                  <p className="text-xs text-temple-silver uppercase tracking-wider mb-2">Abode</p>
                  <p className={`text-sm font-semibold ${deity.color}`}>{deity.abode}</p>
                </div>
              )}
              {deity.consort && (
                <div className="glass-card rounded-xl p-4 text-center">
                  <p className="text-xs text-temple-silver uppercase tracking-wider mb-2">Consort</p>
                  <p className={`text-sm font-semibold ${deity.color}`}>{deity.consort}</p>
                </div>
              )}
              {deity.element && (
                <div className="glass-card rounded-xl p-4 text-center">
                  <p className="text-xs text-temple-silver uppercase tracking-wider mb-2">Element</p>
                  <p className={`text-sm font-semibold ${deity.color}`}>{deity.element}</p>
                </div>
              )}
              <div className="glass-card rounded-xl p-4 text-center">
                <p className="text-xs text-temple-silver uppercase tracking-wider mb-2">Aspect</p>
                <p className={`text-sm font-semibold ${deity.color}`}>
                  {deity.title?.replace('The ', '')}
                </p>
              </div>
            </div>
          )}

          {/* Avatar Details */}
          {isAvatar && (
            <div className="glass-card rounded-xl p-6 mb-8 border border-blue-400 border-opacity-30">
              <div className="flex items-center justify-between mb-4">
                <p className="text-temple-silver text-sm">Avatar Number</p>
                <div className="w-10 h-10 rounded-full bg-temple-gold text-cosmic-black flex items-center justify-center font-bold">
                  {deity.id}
                </div>
              </div>
              <p className="text-temple-silver text-sm mb-2">Form</p>
              <p className={`text-lg font-cinzel ${deity.color}`}>{deity.form}</p>
            </div>
          )}

          {/* Vedic Deity Category */}
          {isVedicDeity && (
            <div className="glass-card rounded-xl p-4 mb-8 border border-temple-gold border-opacity-30">
              <p className="text-temple-silver text-sm mb-2 text-center">Category</p>
              <p className={`text-lg font-cinzel text-center ${deity.color}`}>{deity.category}</p>
            </div>
          )}

          {/* Decorative Footer */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.div
              className="h-px w-24 bg-gradient-to-r from-transparent to-temple-gold"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="w-3 h-3 rounded-full bg-temple-gold"
              animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="h-px w-24 bg-gradient-to-l from-transparent to-temple-gold"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>

          <p className="text-xs text-temple-silver text-center mt-6 opacity-50">
            Press ESC or click outside to close
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default UniversalDeityModal;

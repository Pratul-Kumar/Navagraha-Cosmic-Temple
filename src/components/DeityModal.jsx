import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DeityModal = ({ deity, onClose }) => {
  // Close modal on Escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!deity) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-80 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          exit={{ scale: 0.8, opacity: 0, rotateY: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-3xl w-full glass-card rounded-2xl p-8 md:p-12 max-h-[90vh] overflow-y-auto"
          style={{
            boxShadow: `0 0 50px ${deity.auraColor}, 0 0 100px ${deity.auraColor}, inset 0 0 50px ${deity.auraColor}33`,
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-temple-gold hover:text-white transition-colors text-3xl font-bold z-10 w-10 h-10 flex items-center justify-center hover:bg-temple-gold hover:bg-opacity-20 rounded-full"
            aria-label="Close"
          >
            ×
          </button>

          {/* Deity Symbol with enhanced animation */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center relative"
            style={{
              backgroundColor: deity.color,
              boxShadow: `0 0 40px ${deity.auraColor}, 0 0 80px ${deity.auraColor}`,
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-dashed opacity-30"
              style={{ borderColor: deity.color === '#FFFFFF' ? '#FFD700' : '#FFFFFF' }}
            />
            <span className="text-5xl font-bold relative z-10" style={{
              color: deity.color === '#FFFFFF' || deity.color === '#FFFF00' ? '#050505' : '#FFFFFF',
              textShadow: '0 2px 10px rgba(0,0,0,0.5)',
            }}>
              {deity.planet === "Sun" ? "☉" : 
               deity.planet === "Moon" ? "☽" : 
               deity.planet === "Mars" ? "♂" : 
               deity.planet === "Mercury" ? "☿" : 
               deity.planet === "Jupiter" ? "♃" : 
               deity.planet === "Venus" ? "♀" : 
               deity.planet === "Saturn" ? "♄" : 
               deity.planet === "North Node" ? "☊" : "☋"}
            </span>
          </motion.div>

          {/* Deity Name */}
          <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-temple-gold text-center mb-2">
            {deity.name}
          </h2>

          {/* Planet & Title */}
          <p className="text-xl text-temple-silver text-center mb-6">
            {deity.planet} • {deity.title}
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <div className="glass-card rounded-lg p-3 text-center border border-temple-gold border-opacity-20">
              <p className="text-xs text-temple-silver uppercase tracking-wider mb-1">Day</p>
              <p className="text-sm font-semibold" style={{ color: deity.color }}>{deity.rulingDay}</p>
            </div>
            <div className="glass-card rounded-lg p-3 text-center border border-temple-gold border-opacity-20">
              <p className="text-xs text-temple-silver uppercase tracking-wider mb-1">Gemstone</p>
              <p className="text-sm font-semibold" style={{ color: deity.color }}>{deity.gemstone}</p>
            </div>
            <div className="glass-card rounded-lg p-3 text-center border border-temple-gold border-opacity-20">
              <p className="text-xs text-temple-silver uppercase tracking-wider mb-1">Element</p>
              <p className="text-sm font-semibold" style={{ color: deity.color }}>{deity.element}</p>
            </div>
            <div className="glass-card rounded-lg p-3 text-center border border-temple-gold border-opacity-20">
              <p className="text-xs text-temple-silver uppercase tracking-wider mb-1">Direction</p>
              <p className="text-sm font-semibold" style={{ color: deity.color }}>{deity.direction}</p>
            </div>
          </div>

          {/* Mantra Section with Sanskrit */}
          <div className="bg-black bg-opacity-50 rounded-xl p-6 mb-6 border border-temple-gold border-opacity-30 relative overflow-hidden">
            <motion.div
              className="absolute inset-0 opacity-10"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              style={{
                background: `linear-gradient(45deg, ${deity.auraColor}, transparent, ${deity.auraColor})`,
                backgroundSize: '200% 200%',
              }}
            />
            <p className="text-sm text-temple-silver uppercase tracking-widest mb-3 text-center relative z-10">
              Sacred Mantra
            </p>
            <p className="text-3xl md:text-4xl font-cinzel text-center mb-2 relative z-10" style={{ color: deity.color }}>
              {deity.mantraSanskrit}
            </p>
            <p className="text-xl font-cinzel text-temple-gold text-center italic relative z-10">
              {deity.mantra}
            </p>
          </div>

          {/* Description */}
          <div className="space-y-4 text-center">
            <div className="bg-gradient-to-r from-transparent via-temple-gold to-transparent h-px w-full opacity-30"></div>
            <p className="text-2xl font-cinzel text-white leading-relaxed">
              {deity.description}
            </p>
            <div className="bg-gradient-to-r from-transparent via-temple-gold to-transparent h-px w-full opacity-30"></div>
            <p className="text-base text-temple-silver leading-relaxed max-w-2xl mx-auto pt-2">
              {deity.detailedDescription}
            </p>
          </div>

          {/* Decorative Border */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <motion.div 
              className="h-px w-20 bg-gradient-to-r from-transparent to-temple-gold"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: deity.color }}
              animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div 
              className="h-px w-20 bg-gradient-to-l from-transparent to-temple-gold"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>

          {/* Keyboard hint */}
          <p className="text-xs text-temple-silver text-center mt-6 opacity-50">
            Press ESC to close
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DeityModal;

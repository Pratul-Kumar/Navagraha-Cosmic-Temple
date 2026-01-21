import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NavagrahaBottomSheet = ({ graha, isOpen, onClose }) => {
  if (!graha) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-gradient-to-b ${graha.bgGradient} backdrop-blur-md border border-temple-gold/20 shadow-2xl shadow-temple-gold/10`}
          >
            {/* Handle Bar */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1 rounded-full bg-temple-gold/40" />
            </div>

            {/* Content */}
            <div className="px-6 pb-8">
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="absolute top-6 right-6 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-temple-gold/20 hover:bg-temple-gold/40 transition-colors"
              >
                <span className="text-xl text-temple-gold">✕</span>
              </motion.button>

              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-center mb-6 pt-4"
              >
                <div className="text-7xl mb-4">{graha.icon}</div>
                <h2 className={`text-4xl md:text-5xl font-cinzel font-bold ${graha.color} mb-2`}>
                  {graha.name}
                </h2>
                <p className="text-lg md:text-xl text-temple-gold font-cinzel italic mb-1">
                  {graha.role}
                </p>
                <p className="text-sm text-temple-silver">
                  {graha.day}
                </p>
              </motion.div>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2 }}
                className="h-px bg-gradient-to-r from-transparent via-temple-gold to-transparent mb-6"
              />

              {/* Mantra */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mb-6 p-4 rounded-xl bg-cosmic-black/40 backdrop-blur-sm border border-temple-gold/20"
              >
                <p className="text-xs text-temple-silver mb-2 uppercase tracking-widest">
                  Sacred Mantra
                </p>
                <p className="text-lg md:text-xl font-semibold text-temple-gold italic">
                  {graha.mantra}
                </p>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6"
              >
                <p className="text-xs text-temple-silver mb-3 uppercase tracking-widest">
                  Description
                </p>
                <p className="text-base md:text-lg text-gray-200 leading-relaxed">
                  {graha.desc}
                </p>
              </motion.div>

              {/* Info Grid */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="grid grid-cols-2 gap-4 mb-6"
              >
                <div className="p-4 rounded-xl bg-cosmic-black/40 backdrop-blur-sm border border-temple-gold/20 text-center">
                  <p className="text-xs text-temple-silver mb-1 uppercase tracking-widest">
                    Element
                  </p>
                  <p className="text-lg font-semibold text-temple-gold">
                    {graha.element}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-cosmic-black/40 backdrop-blur-sm border border-temple-gold/20 text-center">
                  <p className="text-xs text-temple-silver mb-1 uppercase tracking-widest">
                    Symbol
                  </p>
                  <p className="text-3xl font-bold text-temple-gold">
                    {graha.symbol}
                  </p>
                </div>
              </motion.div>

              {/* Call to Action */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center pt-4"
              >
                <p className="text-sm text-temple-silver italic">
                  Meditate on this deity's blessings
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-temple-gold/20 to-temple-gold/10 border border-temple-gold/40 hover:border-temple-gold/60 text-temple-gold font-semibold transition-all min-h-[44px]"
                >
                  Close
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NavagrahaBottomSheet;

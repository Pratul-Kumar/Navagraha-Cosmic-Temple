import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const NavagrahaMobileCards = ({ grahas, onCardClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.6 }}
      className="space-y-3 px-4 pb-8"
    >
      {grahas.map((graha, index) => (
        <motion.button
          key={graha.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: index * 0.05,
            type: 'spring',
            damping: 20,
            stiffness: 100,
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onCardClick(graha)}
          className="w-full text-left group"
        >
          <div
            className={`relative w-full min-h-[70px] rounded-2xl p-4 border border-temple-gold border-opacity-20 backdrop-blur-md overflow-hidden transition-all bg-gradient-to-br ${graha.bgGradient}`}
          >
            {/* Animated background glow on hover */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background: `radial-gradient(circle, ${graha.glowColor} 0%, transparent 70%)`,
              }}
            />

            {/* Content */}
            <div className="relative z-10 flex items-center justify-between gap-4 h-full">
              {/* Icon and Text */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <motion.div
                  className="text-5xl flex-shrink-0"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.1,
                  }}
                >
                  {graha.icon}
                </motion.div>

                <div className="min-w-0 flex-1">
                  <h3 className={`text-xl font-cinzel font-bold ${graha.color} truncate`}>
                    {graha.name}
                  </h3>
                  <p className="text-xs text-temple-gold italic truncate">
                    {graha.role}
                  </p>
                </div>
              </div>

              {/* Chevron indicator */}
              <motion.div
                className="flex-shrink-0"
                animate={{
                  x: [0, 4, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.1,
                }}
              >
                <ChevronRight className="w-6 h-6 text-temple-gold/60 group-hover:text-temple-gold transition-colors" />
              </motion.div>
            </div>

            {/* Tap indicator - pulsing dot on bottom right */}
            <motion.div
              className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-temple-gold/40"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.1,
              }}
            />
          </div>
        </motion.button>
      ))}

      {/* Information footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: grahas.length * 0.05 + 0.3 }}
        className="pt-4 px-2 text-center text-xs text-temple-silver/60"
      >
        Tap any planet to explore its cosmic significance
      </motion.div>
    </motion.div>
  );
};

export default NavagrahaMobileCards;

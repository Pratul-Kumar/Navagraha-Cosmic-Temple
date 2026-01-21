import React from 'react';
import { motion } from 'framer-motion';

const DeityCard = ({ deity, index, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.1,
        type: "spring",
        damping: 20,
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 15px 50px ${deity.auraColor}`,
      }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(deity)}
      className="glass-card rounded-xl p-6 cursor-pointer relative overflow-hidden"
      style={{
        borderColor: deity.color,
        borderWidth: '2px',
      }}
    >
      {/* Animated background glow */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          background: `linear-gradient(135deg, ${deity.auraColor}, transparent, ${deity.auraColor})`,
          backgroundSize: '200% 200%',
        }}
      />

      <div className="flex items-center gap-4 relative z-10">
        {/* Symbol Circle with enhanced animation */}
        <motion.div
          className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 relative"
          style={{
            backgroundColor: deity.color,
            boxShadow: `0 0 25px ${deity.auraColor}`,
          }}
          animate={{
            boxShadow: [
              `0 0 20px ${deity.auraColor}`,
              `0 0 35px ${deity.auraColor}`,
              `0 0 20px ${deity.auraColor}`,
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <motion.span 
            className="text-3xl"
            style={{
              color: deity.color === '#FFFFFF' || deity.color === '#FFFF00' ? '#050505' : '#FFFFFF',
              textShadow: '0 2px 8px rgba(0,0,0,0.3)',
            }}
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {deity.planet === "Sun" ? "☉" : 
             deity.planet === "Moon" ? "☽" : 
             deity.planet === "Mars" ? "♂" : 
             deity.planet === "Mercury" ? "☿" : 
             deity.planet === "Jupiter" ? "♃" : 
             deity.planet === "Venus" ? "♀" : 
             deity.planet === "Saturn" ? "♄" : 
             deity.planet === "North Node" ? "☊" : "☋"}
          </motion.span>

          {/* Rotating ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 rounded-full border-2 border-dashed opacity-30"
            style={{
              borderColor: deity.color === '#FFFFFF' || deity.color === '#FFFF00' ? '#050505' : '#FFFFFF',
            }}
          />
        </motion.div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-xl font-cinzel font-bold mb-1" style={{ color: deity.color }}>
            {deity.name}
          </h3>
          <p className="text-sm text-temple-silver mb-1">
            {deity.planet} • {deity.title}
          </p>
          <p className="text-xs text-temple-silver opacity-70">
            {deity.description}
          </p>
        </div>

        {/* Arrow with animation */}
        <motion.div 
          className="text-temple-gold text-2xl"
          animate={{
            x: [0, 5, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          →
        </motion.div>
      </div>

      {/* Bottom decorative line */}
      <motion.div
        className="absolute bottom-0 left-0 h-1 rounded-b-xl"
        style={{
          background: `linear-gradient(90deg, transparent, ${deity.color}, transparent)`,
        }}
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{
          delay: index * 0.1 + 0.5,
          duration: 0.8,
        }}
      />
    </motion.div>
  );
};

export default DeityCard;

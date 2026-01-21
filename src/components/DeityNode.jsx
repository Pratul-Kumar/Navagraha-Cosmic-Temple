import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DeityNode = ({ deity, position, index, onClick, isSun }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: index * 0.15,
          type: "spring",
          damping: 15,
          stiffness: 100,
        }}
        whileHover={{
          scale: 1.25,
          zIndex: 50,
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => onClick(deity)}
        className={`absolute cursor-pointer ${isSun ? 'breathe' : ''}`}
        style={{
          left: `calc(50% + ${position.x}px)`,
          top: `calc(50% + ${position.y}px)`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* Outer Glow with enhanced pulsing */}
        <motion.div
          animate={isSun ? {
            scale: [1, 1.3, 1],
            opacity: [0.6, 0.9, 0.6],
          } : {
            y: [0, -12, 0],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: isSun ? 3 : 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 rounded-full blur-xl"
          style={{
            backgroundColor: deity.auraColor,
            width: isSun ? '160px' : '110px',
            height: isSun ? '160px' : '110px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Rotating ring effect */}
        {(isSun || isHovered) && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: isSun ? 30 : 15,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute rounded-full border-2 border-dashed"
            style={{
              borderColor: deity.color,
              opacity: 0.4,
              width: isSun ? '150px' : '110px',
              height: isSun ? '150px' : '110px',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
        )}

        {/* Main Circle */}
        <motion.div
          whileHover={{
            boxShadow: `0 0 40px ${deity.auraColor}, 0 0 80px ${deity.auraColor}, inset 0 0 20px ${deity.auraColor}`,
          }}
          className={`relative glass-card rounded-full flex flex-col items-center justify-center ${
            isSun ? 'w-28 h-28 md:w-36 md:h-36' : 'w-20 h-20 md:w-24 md:h-24'
          }`}
          style={{
            borderColor: deity.color,
            borderWidth: '2px',
            boxShadow: `0 0 20px ${deity.auraColor}`,
          }}
        >
          {/* Planet Symbol with enhanced animation */}
          <motion.span 
            className={`${isSun ? 'text-4xl md:text-6xl' : 'text-2xl md:text-3xl'} mb-1`}
            style={{ color: deity.color }}
            animate={isSun ? {
              textShadow: [
                `0 0 10px ${deity.color}`,
                `0 0 20px ${deity.color}`,
                `0 0 10px ${deity.color}`,
              ]
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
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
          
          {/* Deity Name */}
          <span 
            className={`font-cinzel font-semibold ${isSun ? 'text-sm md:text-lg' : 'text-xs md:text-sm'}`}
            style={{ color: deity.color }}
          >
            {deity.name}
          </span>
        </motion.div>

        {/* Orbital Ring (only for planets, not sun) */}
        {!isSun && (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20 + index * 5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                border: `1px solid ${deity.color}`,
                opacity: 0.3,
                width: '130%',
                height: '130%',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 30 + index * 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                border: `1px dotted ${deity.color}`,
                opacity: 0.2,
                width: '150%',
                height: '150%',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
          </>
        )}
      </motion.div>

      {/* Hover Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute glass-card rounded-lg px-4 py-2 pointer-events-none z-50 whitespace-nowrap"
            style={{
              left: `calc(50% + ${position.x}px)`,
              top: `calc(50% + ${position.y}px + ${isSun ? 90 : 70}px)`,
              transform: 'translateX(-50%)',
              borderColor: deity.color,
              boxShadow: `0 4px 20px ${deity.auraColor}`,
            }}
          >
            <p className="text-xs font-cinzel text-temple-gold font-semibold mb-1">
              {deity.name}
            </p>
            <p className="text-xs text-temple-silver">
              {deity.title} • Click to explore
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DeityNode;

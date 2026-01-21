import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CosmicBackground = () => {
  const [stars, setStars] = useState([]);
  const [shootingStars, setShootingStars] = useState([]);

  useEffect(() => {
    // Generate random stars
    const generateStars = () => {
      const newStars = [];
      for (let i = 0; i < 200; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2.5 + 0.5,
          delay: Math.random() * 3,
          duration: Math.random() * 3 + 2,
        });
      }
      setStars(newStars);
    };

    generateStars();

    // Generate shooting stars periodically
    const shootingStarInterval = setInterval(() => {
      const newShootingStar = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 30, // Keep them in upper portion
        angle: Math.random() * 60 + 30, // 30-90 degrees
      };
      setShootingStars(prev => [...prev, newShootingStar]);

      // Remove shooting star after animation
      setTimeout(() => {
        setShootingStars(prev => prev.filter(s => s.id !== newShootingStar.id));
      }, 2000);
    }, 3000); // New shooting star every 3 seconds

    return () => clearInterval(shootingStarInterval);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient background with parallax effect */}
      <motion.div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 50%, #1a0033 0%, #050505 50%, #000000 100%)
          `,
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />

      {/* Aurora effect */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1/3 opacity-20"
        style={{
          background: 'linear-gradient(180deg, rgba(0,255,200,0.2) 0%, transparent 100%)',
        }}
        animate={{
          opacity: [0.1, 0.3, 0.1],
          scaleY: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="star absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
            boxShadow: star.size > 2 ? '0 0 4px rgba(255,255,255,0.8)' : 'none',
          }}
        />
      ))}

      {/* Shooting Stars */}
      {shootingStars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute"
          initial={{
            x: `${star.x}vw`,
            y: `${star.y}vh`,
            opacity: 1,
          }}
          animate={{
            x: `${star.x + 50}vw`,
            y: `${star.y + 50}vh`,
            opacity: 0,
          }}
          transition={{
            duration: 1.5,
            ease: 'easeOut',
          }}
        >
          <div
            className="w-1 h-1 bg-white rounded-full"
            style={{
              boxShadow: '0 0 10px rgba(255,255,255,1), 0 0 20px rgba(255,215,0,0.5)',
            }}
          />
          <div
            className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-white to-transparent"
            style={{
              width: '60px',
              transform: `rotate(${star.angle}deg)`,
              transformOrigin: 'left center',
            }}
          />
        </motion.div>
      ))}

      {/* Enhanced Nebula effects with animation */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(255,215,0,0.4) 0%, rgba(255,140,0,0.2) 50%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(138,43,226,0.4) 0%, rgba(75,0,130,0.2) 50%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, -40, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute top-1/2 right-1/3 w-80 h-80 rounded-full blur-3xl opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(0,191,255,0.3) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.08, 0.18, 0.08],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};

export default CosmicBackground;

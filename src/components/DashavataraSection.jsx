import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const AvatarCard = ({ avatar, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ 
        scale: 1.05,
        y: -10,
      }}
      className="glass-card rounded-xl p-6 min-w-[280px] cursor-pointer relative overflow-hidden"
      style={{
        background: 'rgba(255, 255, 255, 0.03)',
      }}
    >
      {/* Number Badge */}
      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-temple-gold text-cosmic-black flex items-center justify-center font-bold text-sm">
        {avatar.id}
      </div>

      {/* Icon */}
      <motion.div
        animate={{
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="text-6xl mb-4 text-center"
      >
        {avatar.icon}
      </motion.div>

      {/* Name */}
      <h4 className={`text-2xl font-cinzel font-bold ${avatar.color} mb-1 text-center`}>
        {avatar.name}
      </h4>

      {/* Form */}
      <p className="text-sm text-temple-gold text-center mb-3 italic">
        {avatar.form}
      </p>

      {/* Description */}
      <p className="text-xs text-gray-400 text-center leading-relaxed">
        {avatar.desc}
      </p>

      {/* Bottom Glow */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl"
        style={{
          background: `linear-gradient(90deg, transparent, ${avatar.color.replace('text-', 'rgb(var(--')})}, transparent)`,
          opacity: 0.6
        }}
        animate={{
          opacity: [0.3, 0.8, 0.3]
        }}
        transition={{
          duration: 2,
          repeat: Infinity
        }}
      />
    </motion.div>
  );
};

const DashavataraSection = ({ dashavatara }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={containerRef} className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold text-blue-400 mb-4">
            Dashavatara
          </h2>
          <p className="text-xl text-temple-silver italic mb-2">
            The Ten Incarnations of Vishnu
          </p>
          <p className="text-sm text-gray-400 max-w-3xl mx-auto">
            Whenever dharma declines and adharma rises, the Lord descends to restore balance
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-blue-400" />
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-blue-400" />
          </div>
        </motion.div>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="relative">
        <div className="overflow-x-auto hide-scrollbar pb-8">
          <motion.div 
            className="flex gap-6 px-4 md:px-8"
            style={{ x }}
          >
            {dashavatara.map((avatar, index) => (
              <AvatarCard
                key={avatar.id}
                avatar={avatar}
                index={index}
              />
            ))}
          </motion.div>
        </div>

        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-cosmic-black to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-cosmic-black to-transparent pointer-events-none" />
      </div>

      {/* Scroll Hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-center text-temple-silver text-sm mt-6 italic"
      >
        ← Scroll horizontally to explore →
      </motion.p>
    </section>
  );
};

export default DashavataraSection;

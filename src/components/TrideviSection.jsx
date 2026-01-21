import React from 'react';
import { motion } from 'framer-motion';

const TrideviCard = ({ goddess, index, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      whileHover={{ 
        scale: 1.05, 
        y: -10,
        boxShadow: `0 20px 60px ${goddess.glowColor}`
      }}
      onClick={() => onClick(goddess)}
      className="glass-card rounded-2xl p-8 cursor-pointer relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${goddess.bgColor})`,
      }}
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          background: `linear-gradient(45deg, ${goddess.glowColor}, transparent, ${goddess.glowColor})`,
          backgroundSize: '200% 200%',
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-7xl mb-6 text-center"
        >
          {goddess.icon}
        </motion.div>

        {/* Name */}
        <h3 className={`text-3xl font-cinzel font-bold ${goddess.color} mb-2 text-center`}>
          {goddess.name}
        </h3>

        {/* Title */}
        <p className="text-lg text-temple-gold font-cinzel mb-4 text-center">
          {goddess.title}
        </p>

        {/* Description */}
        <p className="text-sm text-gray-300 leading-relaxed text-center">
          {goddess.desc}
        </p>

        {/* Decorative Line */}
        <motion.div
          className="h-1 rounded-full mt-6 mx-auto"
          style={{ 
            background: `linear-gradient(90deg, transparent, ${goddess.glowColor}, transparent)`,
            width: '60%'
          }}
          animate={{
            width: ['60%', '80%', '60%'],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 3,
            repeat: Infinity
          }}
        />
      </div>
    </motion.div>
  );
};

const TrideviSection = ({ tridevi, onDeityClick }) => {
  return (
    <section className="relative py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold text-temple-gold mb-4">
            The Tridevi
          </h2>
          <p className="text-xl text-temple-silver italic">
            The Divine Feminine Trinity
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-temple-gold" />
            <div className="w-2 h-2 rounded-full bg-temple-gold" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-temple-gold" />
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tridevi.map((goddess, index) => (
            <TrideviCard
              key={goddess.id}
              goddess={goddess}
              index={index}
              onClick={onDeityClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrideviSection;

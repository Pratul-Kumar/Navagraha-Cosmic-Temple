import React from 'react';
import { motion } from 'framer-motion';

const AvatarCardMobile = ({ avatar, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative w-[85vw] max-w-sm h-[65vh] min-h-[500px] flex-shrink-0 snap-center flex flex-col group"
    >
      {/* Card Container - Kept the slate bg for readability, but you can change to bg-black/40 for more glass effect */}
      <div className="relative flex-1 rounded-[2rem] overflow-hidden bg-slate-900/90 border border-slate-800 shadow-2xl transition-all duration-500 backdrop-blur-sm">
        
        {/* Dynamic Background Gradient (Cosmic Ocean feel) */}
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            background: `linear-gradient(to bottom, ${avatar.color}, #0f172a 80%)`
          }}
        />
        
        {/* Animated Noise Texture */}
        <div className="absolute inset-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />

        {/* Large Watermark Number */}
        <div className="absolute -right-4 top-20 text-[12rem] font-bold font-serif opacity-5 select-none pointer-events-none text-white leading-none">
          {avatar.id}
        </div>

        {/* Top Section: Visualization */}
        <div className="relative h-[45%] flex items-center justify-center p-6 overflow-hidden">
          {/* Glowing Orb */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute w-40 h-40 rounded-full blur-3xl"
            style={{ backgroundColor: avatar.color }}
          />
          
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 text-8xl md:text-9xl drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
          >
            {avatar.icon}
          </motion.div>
        </div>

        {/* Bottom Section: Info */}
        <div className="relative h-[55%] bg-black/20 backdrop-blur-md border-t border-white/5 p-6 flex flex-col">
          
          {/* Header */}
          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/10 text-white/70 border border-white/5">
                Avatar {avatar.id}
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            
            <h3 className="text-3xl font-cinzel font-bold text-white mb-1 tracking-wide">
              {avatar.name}
            </h3>
            <p className="text-sm font-medium text-blue-200/80 italic">
              {avatar.form}
            </p>
          </div>

          {/* Scrollable Description */}
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <p className="text-sm text-slate-300 leading-relaxed font-sans text-justify opacity-90">
              {avatar.desc}
            </p>
          </div>

          {/* Footer Action */}
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-cinzel uppercase tracking-wider">
              Preservation
            </span>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="text-xs font-bold text-blue-300 flex items-center gap-1 group-hover:text-blue-200 transition-colors"
            >
              Read Legend <span className="text-lg">→</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const DashavataraSnap = ({ dashavatara }) => {
  return (
    // Removed bg-[#020617] and removed the background Ambience div
    <section className="relative py-12 overflow-hidden bg-transparent">
      
      <div className="relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="px-6 mb-8"
        >
          <h2 className="text-4xl font-cinzel font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-blue-100 to-amber-100 mb-2">
            Dashavatara
          </h2>
          <p className="text-sm text-blue-200/40 font-light tracking-wider uppercase">
            The Evolution of Consciousness
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="overflow-x-auto pb-8 hide-scrollbar snap-x snap-mandatory touch-pan-x">
          <div className="flex px-6 gap-5 w-max">
            {dashavatara.map((avatar, index) => (
              <AvatarCardMobile
                key={avatar.id}
                avatar={avatar}
                index={index}
              />
            ))}
            {/* Spacer for last card visibility */}
            <div className="w-4 opacity-0" />
          </div>
        </div>
        
        {/* Swipe Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex justify-center gap-2 mt-2"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500/30" />
        </motion.div>
      </div>
    </section>
  );
};

export default DashavataraSnap;
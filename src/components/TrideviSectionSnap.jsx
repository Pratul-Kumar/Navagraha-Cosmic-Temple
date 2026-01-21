import React from 'react';
import { motion } from 'framer-motion';

const TrideviCardSnap = ({ goddess, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="relative w-[85vw] max-w-sm h-[580px] flex-shrink-0 snap-center flex flex-col group"
    >
      {/* Main Card Container */}
      <div 
        className="relative flex-1 rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-2xl transition-all duration-500"
        style={{
          boxShadow: `0 0 0 1px rgba(255,255,255,0.05), 0 20px 40px -10px ${goddess.glowColor}20`
        }}
      >
        {/* Dynamic Background Gradient */}
        <div 
          className="absolute inset-0 opacity-20 transition-opacity duration-700 group-hover:opacity-30"
          style={{
            background: `radial-gradient(circle at 50% 30%, ${goddess.glowColor}, transparent 70%)`
          }}
        />
        
        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Animated Border Gradient */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: `linear-gradient(180deg, ${goddess.glowColor}00, ${goddess.glowColor}40)`
          }}
        />

        {/* Content Container */}
        <div className="relative z-10 h-full flex flex-col p-6 md:p-8">
          
          {/* Top Section: Icon & Identity */}
          <div className="text-center mb-6">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative inline-flex items-center justify-center w-24 h-24 mb-4"
            >
              {/* Glowing Halo behind icon */}
              <div 
                className="absolute inset-0 blur-2xl opacity-40 rounded-full"
                style={{ backgroundColor: goddess.glowColor }}
              />
              <span className="relative text-7xl drop-shadow-lg filter">
                {goddess.icon}
              </span>
            </motion.div>

            <h3 className={`text-3xl font-cinzel font-bold mb-1 tracking-wide bg-clip-text text-transparent bg-gradient-to-r ${
              goddess.name === 'Saraswati' ? 'from-white to-blue-100' : 
              goddess.name === 'Lakshmi' ? 'from-rose-100 to-rose-400' : 
              'from-amber-100 to-red-400'
            }`}>
              {goddess.name}
            </h3>
            <p className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium">
              {goddess.title}
            </p>
          </div>

          {/* Middle Section: Scrollable Description */}
          <div className="flex-1 overflow-y-auto min-h-0 pr-1 custom-scrollbar mb-6">
             {/* Decorative Divider */}
            <div className="flex items-center gap-4 mb-4 opacity-30">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white" />
              <div className="w-1 h-1 rounded-full bg-white" />
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white" />
            </div>
            
            <p className="text-sm md:text-[15px] text-gray-300 leading-relaxed font-sans text-justify opacity-90">
              {goddess.desc}
            </p>
          </div>

          {/* Bottom Section: Attribute Grid */}
          <div className="grid grid-cols-2 gap-3 mt-auto">
            <div className="bg-white/5 rounded-xl p-3 border border-white/5 backdrop-blur-sm">
              <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Aspect</p>
              <p className="text-xs font-semibold text-gray-200">{goddess.aspect || "Divine Power"}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3 border border-white/5 backdrop-blur-sm">
              <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Consort</p>
              <p className="text-xs font-semibold text-gray-200">{goddess.consort || "Trimurti"}</p>
            </div>
             {/* Action Button */}
             <button className="col-span-2 py-3 mt-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-cinzel text-white/80 uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
                <span>View Prayers</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="opacity-60">
                  <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
             </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const TrideviSectionSnap = ({ tridevi }) => {
  return (
    <section className="relative py-12 bg-[#050505] overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-purple-900/10 to-transparent pointer-events-none" />

      <div className="relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="px-6 mb-8"
        >
          <h2 className="text-4xl font-cinzel font-bold text-transparent bg-clip-text bg-gradient-to-br from-purple-200 via-fuchsia-100 to-rose-200 mb-2">
            The Tridevi
          </h2>
          <p className="text-sm text-white/40 font-light tracking-wide">
            Swipe to explore the Divine Feminine
          </p>
        </motion.div>

        {/* Snap Scroll Container */}
        {/* pb-8 accounts for bottom shadow clipping */}
        <div className="overflow-x-auto pb-12 hide-scrollbar snap-x snap-mandatory touch-pan-x">
          <div className="flex px-6 gap-5 w-max">
            {tridevi.map((goddess, index) => (
              <TrideviCardSnap
                key={goddess.id}
                goddess={goddess}
                index={index}
              />
            ))}
            
            {/* Spacer to allow the last card to be centered or fully viewed */}
            <div className="w-2 opacity-0" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrideviSectionSnap;
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const trimurtiImages = {
  Brahma: '/assets/trimurti/brahma.png',
  Vishnu: '/assets/trimurti/vishnu.png',
  Shiva: '/assets/trimurti/shiva.png',
};

const TrimurtiPillarMobile = ({ deity, index, isExpanded, onTap, onDeityClick }) => {
  const iconSrc = deity.image || trimurtiImages[deity.name] || trimurtiImages[deity.title] || '';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`relative w-full mb-4 rounded-3xl transition-all duration-500 ${
        isExpanded ? 'z-20' : 'z-10'
      }`}
    >
      {/* Background Atmosphere for Active Card */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -inset-[2px] rounded-3xl bg-gradient-to-r from-transparent via-amber-500/20 to-transparent blur-xl"
          />
        )}
      </AnimatePresence>

      <motion.button
        layout="position"
        onClick={() => onTap(deity.id)}
        className={`relative w-full overflow-hidden text-left border backdrop-blur-xl transition-all duration-500 group ${
          isExpanded 
            ? 'bg-black/80 border-amber-400/50 shadow-[0_0_30px_rgba(251,191,36,0.15)]' 
            : 'bg-black/40 border-white/10 hover:bg-black/50 hover:border-amber-500/30'
        } rounded-3xl`}
        whileTap={{ scale: 0.98 }}
      >
        {/* Subtle Grain Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />

        {/* Dynamic Header */}
        <div className="relative flex items-center justify-between p-4 md:p-5 gap-4">
          {/* Icon Container */}
          <motion.div 
            layout="position"
            className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/5 transition-all duration-500 ${
              isExpanded ? 'w-20 h-20 shadow-[0_0_20px_rgba(251,191,36,0.2)]' : 'w-16 h-16'
            }`}
          >
            {iconSrc ? (
              <motion.img
                layoutId={`img-${deity.id}`}
                src={iconSrc}
                alt={deity.name}
                className="w-4/5 h-4/5 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]"
              />
            ) : (
              <span className="text-4xl">{deity.symbol}</span>
            )}
          </motion.div>

          {/* Text Info */}
          <motion.div layout="position" className="flex-1 min-w-0">
            <h3 className={`font-cinzel font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 to-amber-400 transition-all duration-300 ${
              isExpanded ? 'text-2xl mb-1' : 'text-xl'
            }`}>
              {deity.name}
            </h3>
            <p className={`text-sm text-amber-200/60 font-medium tracking-wide transition-opacity duration-300 ${
              isExpanded ? 'opacity-100' : 'opacity-80'
            }`}>
              {deity.title}
            </p>
          </motion.div>

          {/* Chevron */}
          <motion.div
            layout="position"
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
              isExpanded 
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                : 'bg-white/5 border-white/10 text-white/40'
            }`}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </div>

        {/* Expanded Content */}
        <AnimatePresence mode="wait">
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            >
              <div className="px-5 pb-6 pt-0 border-t border-white/5">
                {/* Decorative Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent mb-5" />
                
                <p className="text-gray-300 text-sm leading-relaxed font-sans opacity-90 mb-6">
                  {deity.desc}
                </p>

                {/* Modern Grid Layout */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { label: 'Abode', value: deity.abode },
                    { label: 'Consort', value: deity.consort },
                    { label: 'Element', value: deity.element },
                    { label: 'Role', value: deity.title.replace('The ', '') }
                  ].map((item, i) => (
                    <div key={i} className="bg-white/5 rounded-xl p-3 border border-white/5 hover:border-amber-500/20 transition-colors">
                      <p className="text-[10px] uppercase tracking-widest text-amber-400/60 mb-1">{item.label}</p>
                      <p className="text-sm font-semibold text-gray-100">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Primary Action Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onDeityClick) onDeityClick(deity);
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-yellow-600 text-white font-cinzel font-bold text-sm tracking-wide shadow-lg shadow-amber-900/40 active:scale-[0.98] transition-transform"
                >
                  Enter Sanctum
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
};

const TrimurtiSectionMobile = ({ trimurti, onDeityClick }) => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section className="min-h-screen bg-[#050505] py-12 px-4 relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-amber-600/10 blur-[100px] pointer-events-none" />
      
      <div className="relative max-w-md mx-auto z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl font-cinzel font-bold bg-clip-text text-transparent bg-gradient-to-b from-amber-100 to-amber-600 mb-2 drop-shadow-sm">
            The Trimurti
          </h2>
          <div className="flex items-center justify-center gap-2 opacity-60">
            <div className="h-px w-8 bg-amber-500/50" />
            <span className="text-xs text-amber-200 tracking-[0.2em] uppercase">Cosmic Trinity</span>
            <div className="h-px w-8 bg-amber-500/50" />
          </div>
        </motion.div>

        <div className="space-y-4">
          {trimurti.map((deity, index) => (
            <TrimurtiPillarMobile
              key={deity.id}
              deity={deity}
              index={index}
              isExpanded={expandedId === deity.id}
              onTap={(id) => setExpandedId(expandedId === id ? null : id)}
              onDeityClick={onDeityClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrimurtiSectionMobile;
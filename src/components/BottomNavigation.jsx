import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BottomNavigation = ({ activeSection, onNavigate }) => {
  const navItems = [
    { id: 'hero', label: 'Home', icon: '🕉️' },
    { id: 'trimurti', label: 'Trinity', icon: '⚛️' },
    { id: 'tridevi', label: 'Shakti', icon: '👑' }, // Shortened label for mobile
    { id: 'avatars', label: 'Avatars', icon: '🦁' },
    { id: 'deities', label: 'Devas', icon: '🙏' },
    { id: 'navagraha', label: 'Grahas', icon: '☀️' }, // Shortened label
    { id: 'philosophy', label: 'Veda', icon: '📜' }, // Shortened label
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 md:hidden pointer-events-none">
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="pointer-events-auto bg-black/80 backdrop-blur-xl border border-white/10 rounded-full p-2 shadow-2xl shadow-black/50 max-w-full"
      >
        {/* Scrollable Container for small screens */}
        <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar touch-pan-x px-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="relative flex flex-col items-center justify-center min-w-[60px] h-14 rounded-full transition-colors outline-none select-none"
              >
                {/* Active Background Pill (The "Lamp" Light) */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-gradient-to-b from-amber-500/20 to-amber-600/10 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    {/* Bottom Glow Line */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-amber-400 blur-[2px] rounded-full" />
                  </motion.div>
                )}

                {/* Icon */}
                <span className={`relative z-10 text-xl transition-all duration-300 ${isActive ? 'scale-110 -translate-y-1' : 'opacity-60 grayscale'}`}>
                  {item.icon}
                </span>

                {/* Label (Only visible when active or slightly visible otherwise) */}
                <span className={`relative z-10 text-[9px] font-cinzel font-bold tracking-wider transition-all duration-300 ${
                  isActive ? 'text-amber-400 translate-y-0 opacity-100' : 'text-white/40 -translate-y-1 opacity-0'
                }`}>
                  {item.label}
                </span>
                
                {/* Active Indicator Dot (for minimal mode) */}
                {isActive && (
                   <motion.div 
                     layoutId="activeDot"
                     className="absolute bottom-1 w-1 h-1 bg-amber-400 rounded-full shadow-[0_0_8px_#fbbf24]" 
                   />
                )}
              </button>
            );
          })}
        </div>
      </motion.nav>
    </div>
  );
};

export default BottomNavigation;


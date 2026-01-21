import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NavagrahaDesktopMandala = ({ grahas, onPlanetClick }) => {
  const [hoveredPlanet, setHoveredPlanet] = useState(null);
  
  // Surya (Sun) is center
  const centerPlanet = grahas[0];
  const orbitPlanets = grahas.slice(1);
  const radius = 220; // Expanded radius for desktop

  // Calculate positions
  const positions = orbitPlanets.map((_, index) => {
    const angle = (index * 360) / orbitPlanets.length;
    // -90 degrees offset to start from top
    const rad = ((angle - 90) * Math.PI) / 180; 
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * radius;
    return { x, y, angle };
  });

  return (
    <div className="relative w-full h-[800px] flex items-center justify-center overflow-hidden">

      {/* 2. Sacred Geometry / Orbital Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Outer Slow Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="w-[600px] h-[600px] rounded-full border border-white/5 border-dashed opacity-30"
        />
        {/* Middle Counter-Rotating Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute w-[450px] h-[450px] rounded-full border border-amber-500/10"
        >
           {/* Decorative dots on ring */}
           {[0, 90, 180, 270].map(deg => (
             <div key={deg} className="absolute w-2 h-2 bg-amber-500/40 rounded-full top-0 left-1/2 -translate-x-1/2 -translate-y-1" 
                  style={{ transform: `rotate(${deg}deg) translateY(-225px)` }} />
           ))}
        </motion.div>
        {/* Inner Fast Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute w-[300px] h-[300px] rounded-full border border-white/10 border-dotted"
        />
      </div>

      {/* 3. Connection Lines (SVG Layer) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <g transform="translate(50%, 50%)" style={{ overflow: 'visible' }}>
          {orbitPlanets.map((planet, i) => {
            const isHovered = hoveredPlanet?.id === planet.id;
            return (
              <motion.line
                key={`line-${planet.id}`}
                x1={0}
                y1={0}
                x2={positions[i].x}
                y2={positions[i].y}
                stroke={planet.glowColor}
                strokeWidth={isHovered ? 2 : 1}
                initial={{ opacity: 0, pathLength: 0 }}
                animate={{ 
                  opacity: isHovered ? 0.6 : 0.1,
                  pathLength: isHovered ? 1 : 0 
                }}
                transition={{ duration: 0.3 }}
              />
            );
          })}
        </g>
      </svg>

      {/* 4. Center Planet (Surya) */}
      <motion.div
        className="relative z-20 cursor-pointer group"
        onClick={() => onPlanetClick(centerPlanet)}
        onHoverStart={() => setHoveredPlanet(centerPlanet)}
        onHoverEnd={() => setHoveredPlanet(null)}
        whileHover={{ scale: 1.1 }}
      >
        {/* Sun Glow */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 bg-amber-500 blur-3xl opacity-40 rounded-full"
        />
        
        <div className="relative w-32 h-32 rounded-full bg-gradient-to-b from-amber-300 to-orange-600 shadow-[0_0_50px_rgba(245,158,11,0.4)] flex items-center justify-center border-4 border-orange-400/30 backdrop-blur-md">
          <span className="text-6xl filter drop-shadow-lg">{centerPlanet.icon}</span>
        </div>
        
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center w-max">
           <h3 className="text-xl font-cinzel font-bold text-amber-100 drop-shadow-md">{centerPlanet.name}</h3>
           <p className="text-xs text-amber-500 uppercase tracking-[0.2em]">The Soul</p>
        </div>
      </motion.div>

      {/* 5. Orbiting Planets */}
      {orbitPlanets.map((planet, index) => {
        const pos = positions[index];
        const isHovered = hoveredPlanet?.id === planet.id;

        return (
          <React.Fragment key={planet.id}>
            {/* The Planet Node */}
            <motion.div
              className="absolute z-20 cursor-pointer"
              style={{
                left: '50%',
                top: '50%',
                x: pos.x,
                y: pos.y,
              }}
              initial={{ scale: 0 }}
              animate={{ 
                scale: 1,
                translateX: '-50%',
                translateY: '-50%',
                y: pos.y + (index % 2 === 0 ? -5 : 5) // Slight offset for natural feel
              }}
              whileHover={{ scale: 1.25, zIndex: 50 }}
              onClick={() => onPlanetClick(planet)}
              onHoverStart={() => setHoveredPlanet(planet)}
              onHoverEnd={() => setHoveredPlanet(null)}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }} // Floating animation
                transition={{ 
                  duration: 3 + (index * 0.2), 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: index * 0.1 
                }}
                className="relative flex flex-col items-center"
              >
                {/* Planet Circle */}
                <div 
                  className={`w-16 h-16 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    isHovered 
                      ? 'bg-gray-900 border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.2)]' 
                      : 'bg-black/60 border-white/10 shadow-lg'
                  }`}
                  style={{
                    boxShadow: isHovered ? `0 0 30px ${planet.glowColor}` : undefined
                  }}
                >
                  <span className="text-3xl">{planet.icon}</span>
                </div>
                
                {/* Label (Simple) */}
                <div className={`absolute top-full mt-3 text-center transition-all duration-300 ${isHovered ? 'opacity-0' : 'opacity-70'}`}>
                  <p className="text-xs font-cinzel text-gray-300 font-bold tracking-wider">{planet.name}</p>
                </div>
              </motion.div>
            </motion.div>

            {/* 6. Advanced Tooltip (Only visible on Hover) */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: pos.x > 0 ? -20 : 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`absolute z-50 w-64 p-4 rounded-xl border border-white/10 backdrop-blur-xl bg-black/80 shadow-2xl pointer-events-none`}
                  style={{
                    left: '50%',
                    top: '50%',
                    // Intelligence to place tooltip away from center based on quadrant
                    marginLeft: pos.x + (pos.x > 0 ? 50 : -310), 
                    marginTop: pos.y - 60,
                  }}
                >
                  {/* Tooltip Decoration */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-50" />
                  
                  <h4 className={`text-xl font-cinzel font-bold mb-1 ${planet.color}`}>{planet.name}</h4>
                  <p className="text-xs text-white/50 uppercase tracking-widest mb-3">{planet.title || "Graha"}</p>
                  
                  <div className="space-y-2 text-sm text-gray-300 font-sans">
                    <div className="flex justify-between border-b border-white/10 pb-1">
                      <span className="text-white/40">Ruling Day</span>
                      <span>{planet.day || "Unknown"}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-1">
                      <span className="text-white/40">Gemstone</span>
                      <span>{planet.gem || "Unknown"}</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 text-[10px] text-center text-white/30 italic">
                    Click to reveal full mantra
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default NavagrahaDesktopMandala;
import React from 'react';
import { motion } from 'framer-motion';
import { getCircularPosition } from '../data/deityData';

const ConstellationLines = ({ planets, radius }) => {
  // Create lines connecting adjacent planets
  const lines = [];
  
  for (let i = 0; i < planets.length; i++) {
    const pos1 = getCircularPosition(i, planets.length, radius);
    const pos2 = getCircularPosition((i + 1) % planets.length, planets.length, radius);
    
    lines.push({
      id: i,
      x1: pos1.x,
      y1: pos1.y,
      x2: pos2.x,
      y2: pos2.y,
      color: planets[i].auraColor,
    });
  }

  return (
    <svg
      className="absolute inset-0 pointer-events-none"
      style={{
        width: '100%',
        height: '100%',
        left: 0,
        top: 0,
      }}
    >
      <defs>
        {planets.map((planet, i) => (
          <linearGradient key={i} id={`gradient-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={planet.color} stopOpacity="0.3" />
            <stop offset="50%" stopColor={planet.color} stopOpacity="0.1" />
            <stop offset="100%" stopColor={planets[(i + 1) % planets.length].color} stopOpacity="0.3" />
          </linearGradient>
        ))}
      </defs>

      {lines.map((line) => (
        <motion.line
          key={line.id}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            delay: line.id * 0.2 + 1,
            duration: 0.8,
            opacity: { delay: line.id * 0.2 + 1, duration: 0.4 }
          }}
          x1={`calc(50% + ${line.x1}px)`}
          y1={`calc(50% + ${line.y1}px)`}
          x2={`calc(50% + ${line.x2}px)`}
          y2={`calc(50% + ${line.y2}px)`}
          stroke={`url(#gradient-${line.id})`}
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      ))}

      {/* Lines from center to each planet */}
      {planets.map((planet, i) => {
        const pos = getCircularPosition(i, planets.length, radius);
        return (
          <motion.line
            key={`center-${i}`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.15 }}
            transition={{
              delay: i * 0.15 + 0.5,
              duration: 1,
            }}
            x1="50%"
            y1="50%"
            x2={`calc(50% + ${pos.x}px)`}
            y2={`calc(50% + ${pos.y}px)`}
            stroke={planet.color}
            strokeWidth="0.5"
            strokeOpacity="0.2"
          />
        );
      })}
    </svg>
  );
};

export default ConstellationLines;

import React from 'react';

const Emblem = ({ size = 80 }) => {
  const scale = size / 80;
  return (
    <div className="flex flex-col items-center" style={{ width: size, margin: '0 auto' }}>
      <svg
        viewBox="0 0 100 120"
        width={size}
        height={size * 1.2}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Base platform */}
        <rect x="25" y="82" width="50" height="5" rx="1.5" fill="#374151" />
        <rect x="30" y="76" width="40" height="7" rx="1.5" fill="#374151" />
        
        {/* Abacus band with animals */}
        <rect x="33" y="68" width="34" height="9" rx="2" fill="none" stroke="#374151" strokeWidth="1.5" />
        <circle cx="42" cy="72.5" r="2" fill="#374151" />
        <circle cx="50" cy="72.5" r="2" fill="#374151" />
        <circle cx="58" cy="72.5" r="2" fill="#374151" />
        
        {/* Pillar / Bell shape */}
        <path d="M38 68 L38 44 Q38 38 50 34 Q62 38 62 44 L62 68" fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Ashoka Chakra */}
        <circle cx="50" cy="54" r="9" fill="none" stroke="#374151" strokeWidth="1.5" />
        <circle cx="50" cy="54" r="1.2" fill="#374151" />
        {/* 12 spokes */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x2 = 50 + 8.5 * Math.cos(rad);
          const y2 = 54 + 8.5 * Math.sin(rad);
          return (
            <line
              key={angle}
              x1="50" y1="54" x2={x2} y2={y2}
              stroke="#374151" strokeWidth="0.6"
            />
          );
        })}
        
        {/* Lion heads */}
        <ellipse cx="43" cy="36" rx="5" ry="6" fill="none" stroke="#374151" strokeWidth="1.5" />
        <ellipse cx="57" cy="36" rx="5" ry="6" fill="none" stroke="#374151" strokeWidth="1.5" />
        <circle cx="43" cy="34" r="1.2" fill="#374151" />
        <circle cx="57" cy="34" r="1.2" fill="#374151" />
        
        {/* Crown / Top */}
        <path d="M40 30 Q50 20 60 30" fill="none" stroke="#374151" strokeWidth="1.8" />
        <line x1="50" y1="20" x2="50" y2="14" stroke="#374151" strokeWidth="1.5" />
        <circle cx="50" cy="12" r="2.5" fill="#374151" />
        
        {/* Satyamev Jayate text */}
        <text x="50" y="100" textAnchor="middle" fill="#374151" fontSize="6.5" fontFamily="serif" fontWeight="bold">
          सत्यमेव जयते
        </text>
      </svg>
    </div>
  );
};

export default Emblem;

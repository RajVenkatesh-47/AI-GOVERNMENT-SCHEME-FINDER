import React from 'react';

const Emblem = ({ size = 80 }) => {
  return (
    <div className="flex flex-col items-center" style={{ width: size, margin: '0 auto' }}>
      <svg
        viewBox="0 0 120 150"
        width={size}
        height={size * 1.25}
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
      >
        {/* ===== TOP THREE LIONS (Lion Capital of Ashoka) ===== */}
        
        {/* CENTER LION HEAD */}
        <g fill="#1a237e" stroke="#1a237e">
          {/* Main Crown & Ears */}
          <path d="M 52 14 C 55 8, 65 8, 68 14 C 72 11, 78 13, 76 19 C 78 22, 76 27, 72 29 C 74 34, 70 39, 64 41 L 56 41 C 50 39, 46 34, 48 29 C 44 27, 42 22, 44 19 C 42 13, 48 11, 52 14 Z" fill="#1a237e" />
          
          {/* Mane details (Center Lion) */}
          <path d="M 46 22 C 40 20, 36 28, 42 34 C 38 38, 42 46, 50 48 L 70 48 C 78 46, 82 38, 78 34 C 84 28, 80 20, 74 22" fill="none" stroke="#1a237e" strokeWidth="2.5" strokeLinecap="round" />
          
          {/* Facial Features (Eyes, Muzzle, Nose) */}
          <circle cx="54" cy="24" r="2" fill="#ffffff" stroke="none" />
          <circle cx="66" cy="24" r="2" fill="#ffffff" stroke="none" />
          <circle cx="54" cy="24" r="0.8" fill="#1a237e" stroke="none" />
          <circle cx="66" cy="24" r="0.8" fill="#1a237e" stroke="none" />
          
          {/* Nose & Snout */}
          <path d="M 58 26 L 62 26 L 60 29 Z" fill="#ffffff" stroke="none" />
          <path d="M 57 30 Q 60 33 63 30" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

          {/* ===== LEFT LION PROFILE ===== */}
          <g fill="#1a237e">
            <path d="M 38 24 Q 28 20 25 30 Q 22 40 32 46 Q 30 52 38 56 Q 44 58 48 54 L 46 44 Z" />
            <circle cx="30" cy="30" r="1.5" fill="#ffffff" stroke="none" />
            <path d="M 24 35 Q 28 37 30 34" fill="none" stroke="#ffffff" strokeWidth="1.2" />
          </g>

          {/* ===== RIGHT LION PROFILE ===== */}
          <g fill="#1a237e">
            <path d="M 82 24 Q 92 20 95 30 Q 98 40 88 46 Q 90 52 82 56 Q 76 58 72 54 L 74 44 Z" />
            <circle cx="90" cy="30" r="1.5" fill="#ffffff" stroke="none" />
            <path d="M 96 35 Q 92 37 90 34" fill="none" stroke="#ffffff" strokeWidth="1.2" />
          </g>

          {/* Lion Chest & Torso Base */}
          <path d="M 38 52 Q 60 48 82 52 L 84 66 L 36 66 Z" fill="#1a237e" />
          
          {/* Chest Mane Locks */}
          <path d="M 45 52 L 48 64 M 55 50 L 57 65 M 65 50 L 63 65 M 75 52 L 72 64" stroke="#ffffff" strokeWidth="1.2" />
        </g>

        {/* ===== ABACUS BAND (Middle Platform) ===== */}
        <rect x="24" y="66" width="72" height="18" rx="3" fill="#1a237e" />

        {/* Center Ashoka Chakra on Abacus */}
        <circle cx="60" cy="75" r="7" fill="#ffffff" stroke="#1a237e" strokeWidth="1" />
        <circle cx="60" cy="75" r="1" fill="#1a237e" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          return (
            <line
              key={angle}
              x1="60"
              y1="75"
              x2={60 + 6 * Math.cos(rad)}
              y2={75 + 6 * Math.sin(rad)}
              stroke="#1a237e"
              strokeWidth="0.8"
            />
          );
        })}

        {/* Left Animal Accent (Galloping Horse) */}
        <path d="M 32 75 Q 36 71 40 75 Q 37 78 33 77" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

        {/* Right Animal Accent (Bull) */}
        <path d="M 88 75 Q 84 71 80 75 Q 83 78 87 77" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

        {/* ===== BELL LOTUS BASE ===== */}
        <path d="M 30 84 L 90 84 L 84 96 Q 60 102 36 96 Z" fill="#1a237e" opacity="0.9" />
        <path d="M 40 84 Q 45 94 50 84 M 55 84 Q 60 96 65 84 M 70 84 Q 75 94 80 84" stroke="#ffffff" strokeWidth="1.2" fill="none" />

        <rect x="22" y="96" width="76" height="5" rx="2" fill="#1a237e" />
        <rect x="18" y="102" width="84" height="4" rx="2" fill="#1a237e" opacity="0.85" />

        {/* ===== SATYAMEV JAYATE DEVANAGARI TEXT ===== */}
        <text
          x="60"
          y="124"
          textAnchor="middle"
          fill="#1a237e"
          fontSize="11"
          fontFamily="Georgia, serif"
          fontWeight="bold"
          letterSpacing="1"
        >
          सत्यमेव जयते
        </text>
      </svg>
    </div>
  );
};

export default Emblem;

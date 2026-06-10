import React from 'react';

const WaveBackground = () => {
  return (
    <div className="tricolor-wave">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        {/* Saffron wave */}
        <path
          d="M0,50 C180,90 360,20 540,50 C720,80 900,30 1080,55 C1200,70 1340,45 1440,55 L1440,120 L0,120 Z"
          fill="rgba(255, 153, 51, 0.35)"
        />
        {/* White wave */}
        <path
          d="M0,65 C200,95 400,45 600,65 C800,85 1000,50 1200,70 C1320,78 1400,62 1440,68 L1440,120 L0,120 Z"
          fill="rgba(255, 255, 255, 0.7)"
        />
        {/* Green wave */}
        <path
          d="M0,80 C240,105 480,65 720,82 C960,100 1200,70 1440,85 L1440,120 L0,120 Z"
          fill="rgba(19, 136, 8, 0.3)"
        />
      </svg>
    </div>
  );
};

export default WaveBackground;

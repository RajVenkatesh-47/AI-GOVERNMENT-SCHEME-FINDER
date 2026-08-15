import React from 'react';
import { Shield, FileText, Cpu, Lock } from 'lucide-react';
import Emblem from './Emblem';
import WaveBackground from './WaveBackground';

const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="page-bg india-gate-bg flex flex-col items-center justify-center min-h-screen">
      {/* Main Content — centered */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-3xl mx-auto -mt-10">
        {/* Ashoka Emblem */}
        <Emblem size={80} />

        {/* Title */}
        <h1 className="text-[44px] md:text-[54px] font-extrabold text-navy-600 leading-[1.12] tracking-tight mt-2">
          SevaSetu Yojana
          <br />
          <span className="text-2xl md:text-3xl font-bold text-gray-700">AI Government Scheme Finder</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-600 font-medium mt-4 leading-relaxed">
          Find Government Schemes
          <br />
          You Are Eligible For
        </p>

        {/* Tricolor accent line */}
        <div className="flex mt-4 mb-10">
          <div className="w-10 h-[3px] bg-saffron rounded-l-full" />
          <div className="w-10 h-[3px] bg-gray-300" />
          <div className="w-10 h-[3px] bg-india-green rounded-r-full" />
        </div>

        {/* Get Started Button */}
        <button
          onClick={onGetStarted}
          className="group bg-gradient-to-r from-blue-700 to-navy-600 text-white px-12 py-4 rounded-full text-lg font-bold shadow-[0_6px_28px_rgba(26,35,126,0.35)] hover:shadow-[0_8px_36px_rgba(26,35,126,0.5)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
        >
          Get Started
          <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
        </button>

        {/* Feature Icons Row */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-14 mt-20">
          <FeatureIcon icon={<Shield size={26} />} label={<>100+<br/>Government<br/>Schemes</>} />
          <FeatureIcon icon={<FileText size={26} />} label={<>Official<br/>Information</>} />
          <FeatureIcon icon={<Cpu size={26} />} label={<>AI Powered<br/>Eligibility Check</>} />
          <FeatureIcon icon={<Lock size={26} />} label={<>Secure &<br/>Privacy First</>} />
        </div>
      </div>

      {/* Tricolor Wave */}
      <WaveBackground />
    </div>
  );
};

const FeatureIcon = ({ icon, label }) => (
  <div className="flex flex-col items-center w-[130px] animate-fade-in">
    <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center text-blue-700 mb-3">
      {icon}
    </div>
    <span className="text-[13px] font-semibold text-gray-700 text-center leading-snug">
      {label}
    </span>
  </div>
);

export default LandingPage;

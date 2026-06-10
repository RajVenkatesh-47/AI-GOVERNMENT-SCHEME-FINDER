import React, { useEffect, useState, useRef } from 'react';
import { CheckCircle2, Shield } from 'lucide-react';
import Emblem from './Emblem';

const STEPS = [
  'Checking Age Eligibility',
  'Checking Income Criteria',
  'Checking Occupation Match',
  'Matching 100+ Government Schemes',
  'Finalizing Results',
];

const ProcessingPage = ({ fullName, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    const duration = 3000;
    const interval = 50;
    const totalTicks = duration / interval;
    let tick = 0;

    const timer = setInterval(() => {
      tick++;
      const pct = Math.min(Math.round((tick / totalTicks) * 100), 100);
      setProgress(pct);

      // Map progress to step (5 steps)
      const step = Math.min(Math.floor((pct / 100) * 5), 4);
      setActiveStep(step);

      if (pct >= 100) {
        clearInterval(timer);
        if (!completedRef.current) {
          completedRef.current = true;
          setTimeout(onComplete, 600);
        }
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  // SVG progress ring calculations
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (circumference * progress) / 100;

  return (
    <div
  className="min-h-screen flex flex-col items-center justify-center px-4 relative"
  style={{
    backgroundImage: "url('/assets/processing-bg.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  }}
>
      {/* Floating decorative icons */}
      <div className="absolute left-[8%] top-[25%] w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-blue-500 animate-float z-0">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </div>
      <div className="absolute right-[8%] top-[35%] w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-green-600 animate-float-delayed z-0">
        <span className="font-bold text-xl">₹</span>
      </div>
      <div className="absolute left-[12%] bottom-[28%] w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-indigo-500 animate-float-slow z-0">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      </div>

      {/* Decorative dashed curves */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
        <path d="M 120 700 Q 300 400 120 150" fill="none" stroke="#cbd5e1" strokeWidth="1.5" className="dashed-animate" />
        <path d="M 1300 700 Q 1050 400 1300 150" fill="none" stroke="#cbd5e1" strokeWidth="1.5" className="dashed-animate" />
      </svg>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center max-w-md w-full">
        <Emblem size={68} />

        <h2 className="text-2xl md:text-[28px] font-bold text-gray-800 mt-4 mb-1 text-center">
          Analyzing {fullName ? `profile for ${fullName}` : 'your profile'}...
        </h2>
        <p className="text-gray-500 text-[15px] mb-10">This may take a few seconds</p>

        {/* Circular Progress Ring */}
        <div className="relative w-36 h-36 mb-10">
          <svg width="144" height="144" viewBox="0 0 144 144" className="transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="72" cy="72" r={radius}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="12"
            />
            {/* Progress circle */}
            <circle
              cx="72" cy="72" r={radius}
              fill="none"
              stroke="#1a237e"
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="progress-ring-circle"
            />
          </svg>
          {/* Percentage text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-extrabold text-navy-600">{progress}%</span>
          </div>
          {/* Small star badge on top */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center shadow-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#1e40af" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
        </div>

        {/* Checklist */}
        <div className="w-full max-w-xs space-y-4">
          {STEPS.map((step, idx) => {
            const isDone = idx < activeStep || (idx === activeStep && progress >= (idx + 1) * 20);
            const isCurrent = idx === activeStep && progress < (idx + 1) * 20;

            return (
              <div key={idx} className="flex items-center gap-3">
                {isDone ? (
                  <CheckCircle2 className="text-green-500 flex-shrink-0" size={22} />
                ) : isCurrent ? (
                  <div className="w-[22px] h-[22px] rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse-soft" />
                  </div>
                ) : (
                  <div className="w-[22px] h-[22px] rounded-full bg-gray-200 flex-shrink-0" />
                )}
                <span className={`text-[15px] font-medium ${isDone ? 'text-gray-800' : isCurrent ? 'text-gray-600' : 'text-gray-400'}`}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom security message */}
      <div className="absolute bottom-28 z-10 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-6 py-3 flex items-center gap-2 shadow-sm">
        <Shield className="text-blue-600" size={16} />
        <span className="text-sm font-medium text-gray-700">Your data is secure and not stored anywhere.</span>
      </div>

    </div>
  );
};

export default ProcessingPage;

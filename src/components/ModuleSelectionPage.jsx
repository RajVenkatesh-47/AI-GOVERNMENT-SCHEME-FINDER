import React from 'react';
import Emblem from './Emblem';
import WaveBackground from './WaveBackground';
import { LogOut, Bookmark } from 'lucide-react';

const ModuleSelectionPage = ({ user, onSelectModule, onOpenSaved, onLogout }) => {
  const userName = user?.fullName || 'User';

  return (
    <div className="page-bg india-gate-bg flex flex-col items-center justify-center min-h-screen px-4 py-8 relative">
      {/* Top Right Action Bar */}
      <div className="absolute top-4 right-4 flex items-center gap-3 z-20">
        <button
          onClick={onOpenSaved}
          className="flex items-center gap-1.5 bg-white/90 hover:bg-white text-gray-700 text-xs font-semibold px-3.5 py-2 rounded-xl border border-gray-200 shadow-sm transition-all"
        >
          <Bookmark size={15} className="text-blue-700" />
          Saved Items
        </button>
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 bg-white/90 hover:bg-white text-gray-600 hover:text-red-600 text-xs font-semibold px-3.5 py-2 rounded-xl border border-gray-200 shadow-sm transition-all"
        >
          <LogOut size={15} />
          Logout
        </button>
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl w-full my-auto">
        {/* Three Lions Emblem */}
        <Emblem size={80} />

        {/* Title */}
        <h1 className="text-3xl md:text-[36px] font-black text-navy-600 mt-3 text-center tracking-tight leading-tight">
          Welcome back, {userName}
        </h1>
        <p className="text-gray-600 text-base md:text-[17px] font-medium mt-1.5 mb-10 text-center">
          Choose the service you wish to access today.
        </p>

        {/* Two Module Cards — exact match to mock image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full max-w-3xl">
          
          {/* Card 1 — SevaSetu Yojana */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            {/* House / Family Icon */}
            <div className="w-20 h-20 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4 text-emerald-600 shadow-sm">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>

            <h2 className="text-2xl font-extrabold text-navy-600 mb-2">
              SevaSetu Yojana
            </h2>

            <p className="text-xs text-gray-600 font-medium leading-relaxed mb-4">
              Explore and apply for various central and state government schemes. Find your eligibility instantly.
            </p>

            <ul className="text-xs text-gray-700 font-semibold space-y-1.5 text-left w-full bg-slate-50 p-3.5 rounded-xl border border-slate-100 mb-6">
              <li className="flex items-start gap-1.5">
                <span className="text-blue-700 font-bold">•</span>
                <span>Schemes for education, healthcare, and more.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-blue-700 font-bold">•</span>
                <span>& AI-Powered Eligibility Finder.</span>
              </li>
            </ul>

            <button
              onClick={() => onSelectModule('yojana')}
              className="w-full mt-auto border-2 border-navy-600 text-navy-600 hover:bg-navy-600 hover:text-white font-bold py-3 rounded-xl transition-all text-sm shadow-sm"
            >
              Explore Schemes
            </button>
          </div>

          {/* Card 2 — SevaSetu Naukri */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            {/* Briefcase / Growth Icon */}
            <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 text-blue-600 shadow-sm">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                <polyline points="12 11 16 15 22 9" />
              </svg>
            </div>

            <h2 className="text-2xl font-extrabold text-navy-600 mb-2">
              SevaSetu Naukri
            </h2>

            <p className="text-xs text-gray-600 font-medium leading-relaxed mb-4">
              Discover government job opportunities and citizen services for career growth.
            </p>

            <ul className="text-xs text-gray-700 font-semibold space-y-1.5 text-left w-full bg-slate-50 p-3.5 rounded-xl border border-slate-100 mb-6">
              <li className="flex items-start gap-1.5">
                <span className="text-blue-700 font-bold">•</span>
                <span>Job vacancy alerts and applications.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-blue-700 font-bold">•</span>
                <span>& Skill development and resources.</span>
              </li>
            </ul>

            <button
              onClick={() => onSelectModule('naukri')}
              className="w-full mt-auto border-2 border-navy-600 text-navy-600 hover:bg-navy-600 hover:text-white font-bold py-3 rounded-xl transition-all text-sm shadow-sm"
            >
              Search Jobs
            </button>
          </div>

        </div>
      </div>

      <WaveBackground />
    </div>
  );
};

export default ModuleSelectionPage;

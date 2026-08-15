import React from 'react';
import { ArrowLeft, Bookmark, LogOut } from 'lucide-react';
import Emblem from './Emblem';

const Navbar = ({ activeModule, onSwitchModule, onOpenSaved, onLogout }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
        {/* Left: Branding & Back to Module Select */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onSwitchModule(null)}
            className="p-1.5 rounded-lg text-gray-500 hover:text-navy-600 hover:bg-gray-100 transition-colors"
            title="Back to Service Selection"
          >
            <ArrowLeft size={18} />
          </button>
          
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onSwitchModule(null)}>
            <Emblem size={36} />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-black text-navy-600 leading-tight">
                  SevaSetu AI
                </span>
                <span className="bg-blue-50 text-blue-700 text-[11px] font-bold px-2 py-0.5 rounded-full border border-blue-200">
                  {activeModule === 'yojana' ? 'SevaSetu Yojana' : 'SevaSetu Naukri'}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-medium">
                AI-powered Government Schemes & Jobs Assistant
              </p>
            </div>
          </div>
        </div>

        {/* Center/Right Module switcher and actions */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden sm:flex bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => onSwitchModule('yojana')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeModule === 'yojana'
                  ? 'bg-white text-navy-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yojana (Schemes)
            </button>
            <button
              onClick={() => onSwitchModule('naukri')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeModule === 'naukri'
                  ? 'bg-white text-navy-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Naukri (Jobs)
            </button>
          </div>

          <button
            onClick={onOpenSaved}
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-blue-700 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <Bookmark size={14} className="text-blue-700" />
            <span className="hidden md:inline">Saved</span>
          </button>

          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-red-600 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
            title="Logout"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

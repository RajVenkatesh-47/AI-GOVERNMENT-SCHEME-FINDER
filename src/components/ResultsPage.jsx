import React, { useState } from 'react';
import {
  User, CheckCircle2, AlertTriangle, Info, ExternalLink,
  GraduationCap, HeartPulse, Landmark, Briefcase, Home,
  Lightbulb, Flame, Wheat, ChevronDown, ChevronUp,
  FileText, Shield, RotateCcw, Bookmark, BookmarkCheck, Search
} from 'lucide-react';
import Emblem from './Emblem';
import { api } from '../api';

const CATEGORY_MAP = {
  Agriculture:        { icon: Wheat,        bg: 'bg-emerald-50',  text: 'text-emerald-600' },
  Housing:            { icon: Home,          bg: 'bg-sky-50',      text: 'text-sky-600' },
  Business:           { icon: Briefcase,     bg: 'bg-violet-50',   text: 'text-violet-600' },
  Savings:            { icon: Landmark,      bg: 'bg-amber-50',    text: 'text-amber-600' },
  Pension:            { icon: Landmark,      bg: 'bg-teal-50',     text: 'text-teal-600' },
  Education:          { icon: GraduationCap, bg: 'bg-blue-50',     text: 'text-blue-600' },
  Energy:             { icon: Flame,         bg: 'bg-orange-50',   text: 'text-orange-600' },
  Healthcare:         { icon: HeartPulse,    bg: 'bg-rose-50',     text: 'text-rose-600' },
  'Skill Development':{ icon: Lightbulb,     bg: 'bg-indigo-50',   text: 'text-indigo-600' },
};

const ResultsPage = ({ profile, results, onStartOver }) => {
  const [activeTab, setActiveTab] = useState('eligible');
  const [expandedId, setExpandedId] = useState(null);
  const [savedSchemeIds, setSavedSchemeIds] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [liveResults, setLiveResults] = useState(null);

  React.useEffect(() => {
    api.getFavorites().then(res => {
      if (res && res.favorites) {
        const schemeFavs = res.favorites.filter(f => f.item_type === 'scheme').map(f => String(f.item_id));
        setSavedSchemeIds(new Set(schemeFavs));
      }
    }).catch(() => {});
  }, []);

  const currentResults = liveResults || results;
  const { eligible = [], almostEligible = [] } = currentResults;
  const total = eligible.length + almostEligible.length;

  const handleSchemeSearchSubmit = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setLiveResults(null);
      return;
    }
    setIsSearching(true);
    try {
      const res = await api.searchSchemes(searchQuery);
      if (res) {
        setLiveResults(res);
      }
    } catch (err) {
      console.warn("Live scheme search error:", err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleResetSearch = () => {
    setSearchQuery('');
    setLiveResults(null);
  };

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const toggleSaveScheme = async (scheme) => {
    const isSaved = savedSchemeIds.has(scheme.id);
    if (isSaved) {
      try {
        await api.removeFavorite('scheme', scheme.id);
        setSavedSchemeIds(prev => {
          const next = new Set(prev);
          next.delete(scheme.id);
          return next;
        });
      } catch (e) {}
    } else {
      try {
        await api.addFavorite('scheme', scheme.id, scheme);
        setSavedSchemeIds(prev => new Set(prev).add(scheme.id));
      } catch (e) {}
    }
  };

  const formatIncome = (val) => {
    const num = parseInt(val);
    return isNaN(num) ? val : `₹${num.toLocaleString('en-IN')}`;
  };

  return (
    <div className="min-h-screen bg-[#F0F5FF]">
      {/* ===== HEADER BAR ===== */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Emblem size={48} />
            <div>
              <h1 className="text-xl font-extrabold text-navy-600 leading-tight">
                SevaSetu Yojana — Scheme Finder Results
              </h1>
              <p className="text-[13px] text-gray-500">
                We found {total} official schemes matching your criteria
              </p>
            </div>
          </div>
          <button
            onClick={onStartOver}
            className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-navy-600 transition-colors"
          >
            <RotateCcw size={16} />
            Start Over
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* ===== REALTIME SCHEME SEARCH BAR ===== */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
          <form onSubmit={handleSchemeSearchSubmit} className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Real-Time Scheme Search e.g. 'Scholarship for students', 'Farmer income support', 'PM Awas'"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm font-medium shadow-inner"
              />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="submit"
                disabled={isSearching}
                className="flex-1 sm:flex-none bg-navy-600 hover:bg-navy-700 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center gap-1.5"
              >
                {isSearching ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search size={16} />
                )}
                <span>Search Live Schemes</span>
              </button>
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleResetSearch}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold px-4 py-3 rounded-xl text-xs transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          </form>
        </div>

        {/* ===== SUCCESS ALERT ===== */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 mb-6 animate-fade-in">
          <CheckCircle2 className="text-green-600 flex-shrink-0" size={20} />
          <p className="text-green-800 text-sm font-medium">
            Hello {profile.fullName || 'User'}, based on your profile and real-time portal search, here are your matching schemes.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* ===== LEFT SIDEBAR — Profile Card ===== */}
          <div className="w-full lg:w-[280px] flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-20">
              <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100 mb-4">
                <User className="text-gray-500" size={20} />
                <h3 className="font-bold text-gray-800 text-[15px]">Your Profile</h3>
              </div>
              <div className="space-y-3.5 text-sm">
                <ProfileRow label="Full Name" value={profile.fullName} />
                <ProfileRow label="Age" value={profile.age} />
                <ProfileRow label="Gender" value={profile.gender} />
                <ProfileRow label="Occupation" value={profile.occupation} />
                <ProfileRow label="Annual Income" value={formatIncome(profile.annualIncome)} />
                <ProfileRow label="State" value={profile.state} />
                <ProfileRow label="Category" value={profile.category} last />
              </div>
            </div>

            {/* Warning box */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-2.5 mt-4">
              <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={18} />
              <p className="text-[13px] text-amber-800 font-medium leading-relaxed">
                Please verify eligibility on the official website before applying.
              </p>
            </div>
          </div>

          {/* ===== RIGHT — Schemes ===== */}
          <div className="flex-1 min-w-0">
            {/* Tabs */}
            <div className="flex border-b-2 border-gray-200 mb-5">
              <button
                onClick={() => setActiveTab('eligible')}
                className={`px-6 py-3 text-sm font-semibold border-b-[3px] -mb-[2px] rounded-t-lg transition-all ${
                  activeTab === 'eligible'
                    ? 'border-blue-700 text-blue-800 bg-blue-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                Eligible Schemes ({eligible.length})
              </button>
              <button
                onClick={() => setActiveTab('almost')}
                className={`px-6 py-3 text-sm font-semibold border-b-[3px] -mb-[2px] rounded-t-lg transition-all ${
                  activeTab === 'almost'
                    ? 'border-orange-500 text-orange-800 bg-orange-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                Almost Eligible ({almostEligible.length})
              </button>
            </div>

            {/* Scheme Cards */}
            <div className="space-y-4">
              {activeTab === 'eligible' && (
                eligible.length === 0 ? (
                  <EmptyState text="No eligible schemes found for this query." />
                ) : (
                  eligible.map((scheme) => (
                    <SchemeCard
                      key={scheme.id}
                      scheme={scheme}
                      isExpanded={expandedId === scheme.id}
                      onToggle={() => toggleExpand(scheme.id)}
                      isSaved={savedSchemeIds.has(scheme.id)}
                      onSave={() => toggleSaveScheme(scheme)}
                      badgeColor="bg-green-100 text-green-800 border-green-200"
                    />
                  ))
                )
              )}

              {activeTab === 'almost' && (
                almostEligible.length === 0 ? (
                  <EmptyState text="No almost-eligible schemes to display." />
                ) : (
                  almostEligible.map((scheme) => (
                    <SchemeCard
                      key={scheme.id}
                      scheme={scheme}
                      isExpanded={expandedId === scheme.id}
                      onToggle={() => toggleExpand(scheme.id)}
                      isSaved={savedSchemeIds.has(scheme.id)}
                      onSave={() => toggleSaveScheme(scheme)}
                      badgeColor="bg-amber-100 text-amber-800 border-amber-200"
                      isAlmost
                    />
                  ))
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ===== PROFILE ROW HELPER ===== */
const ProfileRow = ({ label, value, last }) => (
  <div className={`flex justify-between items-center ${!last ? 'pb-3 border-b border-gray-100' : ''}`}>
    <span className="text-gray-500">{label}</span>
    <span className="font-semibold text-gray-800 text-right">{value || 'N/A'}</span>
  </div>
);

/* ===== EMPTY STATE HELPER ===== */
const EmptyState = ({ text }) => (
  <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 shadow-sm">
    <Info className="mx-auto text-gray-300 mb-2" size={40} />
    <p className="text-gray-500 font-medium text-sm">{text}</p>
  </div>
);

/* ===== SCHEME CARD HELPER ===== */
const SchemeCard = ({ scheme, isExpanded, onToggle, isSaved, onSave, badgeColor, isAlmost }) => {
  const categoryInfo = CATEGORY_MAP[scheme.category] || {
    icon: Landmark, bg: 'bg-slate-50', text: 'text-slate-600'
  };
  const CategoryIcon = categoryInfo.icon;
  const verification = scheme.verification || {};

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-all animate-slide-up">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          {/* Category & Verification Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${categoryInfo.bg} ${categoryInfo.text}`}>
              <CategoryIcon size={14} />
              {scheme.category}
            </span>

            <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${verification.badge_class || 'bg-green-100 text-green-800 border-green-200'}`}>
              <CheckCircle2 size={12} />
              {verification.status || '✓ Official Source Verified'}
            </span>
          </div>

          <h2 className="text-xl font-bold text-navy-600 leading-snug">
            {scheme.schemeName}
          </h2>
        </div>

        {/* Save button */}
        <button
          onClick={onSave}
          className={`p-2.5 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-semibold self-start ${
            isSaved
              ? 'bg-blue-50 border-blue-200 text-blue-700'
              : 'bg-white border-gray-200 text-gray-500 hover:text-blue-700 hover:bg-gray-50'
          }`}
        >
          {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          <span>{isSaved ? 'Saved' : 'Save Scheme'}</span>
        </button>
      </div>

      {/* Benefits summary */}
      <div className="py-3 text-sm text-gray-700">
        <p className="font-semibold text-gray-900 mb-1">Key Benefits:</p>
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{scheme.benefits}</p>
      </div>

      {/* Accordion Expand Toggle */}
      <button
        onClick={onToggle}
        className="w-full mt-2 py-2 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-blue-700 hover:text-blue-900 transition-colors"
      >
        <span>{isExpanded ? 'Hide Details & Application Steps' : 'View Details & Application Steps'}</span>
        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="pt-4 border-t border-gray-100 space-y-4 text-xs animate-fade-in">
          {/* How to Apply */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
            <h4 className="font-bold text-gray-800 text-xs mb-1.5 flex items-center gap-1.5">
              <FileText size={14} className="text-navy-600" />
              How to Apply:
            </h4>
            <p className="text-gray-600 leading-relaxed">{scheme.howToApply}</p>
          </div>

          {/* Documents Required */}
          {scheme.requiredDocuments && scheme.requiredDocuments.length > 0 && (
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <h4 className="font-bold text-gray-800 text-xs mb-1.5 flex items-center gap-1.5">
                <Shield size={14} className="text-navy-600" />
                Required Documents:
              </h4>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {scheme.requiredDocuments.map((doc, idx) => (
                  <li key={idx}>{doc}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Link */}
          <div className="pt-2">
            <a
              href={scheme.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy-600 hover:bg-navy-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-sm"
            >
              <span>Visit Official Government Portal</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsPage;

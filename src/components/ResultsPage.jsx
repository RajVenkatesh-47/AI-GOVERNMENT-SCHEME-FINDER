import React, { useState } from 'react';
import {
  User, CheckCircle2, AlertTriangle, Info, ExternalLink,
  GraduationCap, HeartPulse, Landmark, Briefcase, Home,
  Lightbulb, Flame, Wheat, ChevronDown, ChevronUp,
  FileText, Shield, RotateCcw
} from 'lucide-react';
import Emblem from './Emblem';

import { generateAIExplanation } from '../utils/geminiHelper';

// Category → icon + color mapping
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

  const [aiExplanation, setAiExplanation] = useState({});
  const [loadingAI, setLoadingAI] = useState({});

  const { eligible, almostEligible } = results;
  const total = eligible.length + almostEligible.length;

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const formatIncome = (val) => {
    const num = parseInt(val);
    return isNaN(num) ? val : `₹${num.toLocaleString('en-IN')}`;
  };
const handleAIExplanation = async (scheme) => {
  setLoadingAI(prev => ({
    ...prev,
    [scheme.id]: true
  }));

  const explanation = await generateAIExplanation(profile, scheme);

  setAiExplanation(prev => ({
    ...prev,
    [scheme.id]: explanation
  }));

  setLoadingAI(prev => ({
    ...prev,
    [scheme.id]: false
  }));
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
                AI Government Scheme Finder
              </h1>
              <p className="text-[13px] text-gray-500">
                We found {total} schemes you may be eligible for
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
        {/* ===== SUCCESS ALERT ===== */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 mb-6 animate-fade-in">
          <CheckCircle2 className="text-green-600 flex-shrink-0" size={20} />
          <p className="text-green-800 text-sm font-medium">
            Hello {profile.fullName || 'User'}, based on your profile, we found schemes you may be eligible for.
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
                <>
                  {eligible.length === 0 && (
                    <EmptyState text="No eligible schemes found for this profile." />
                  )}
                  {eligible.map(scheme => (
                    <SchemeCard
                      key={scheme.id}
                      scheme={scheme}
                      status="eligible"
                      isExpanded={expandedId === scheme.id}
                      onToggle={() => toggleExpand(scheme.id)}
                      onAIExplain={handleAIExplanation}
                      aiExplanation={aiExplanation}
                      loadingAI={loadingAI}
                    />
                  ))}
                </>
              )}

              {activeTab === 'almost' && (
                <>
                  {almostEligible.length === 0 && (
                    <EmptyState text="No near-match schemes found." />
                  )}
                  {almostEligible.map(scheme => (
                    <SchemeCard
                      key={scheme.id}
                      scheme={scheme}
                      status="almost"
                      isExpanded={expandedId === scheme.id}
                      onToggle={() => toggleExpand(scheme.id)}
                      onAIExplain={handleAIExplanation}
                      aiExplanation={aiExplanation}
                      loadingAI={loadingAI}
                    />
                  ))}
                </>
              )}
            </div>

            {/* Bottom info card — Almost Eligible teaser */}
            {activeTab === 'eligible' && almostEligible.length > 0 && (
              <div
                onClick={() => setActiveTab('almost')}
                className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5 flex items-center justify-between cursor-pointer hover:bg-blue-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Info className="text-blue-600" size={24} />
                  <div>
                    <p className="font-bold text-navy-600 text-sm">Almost Eligible Schemes</p>
                    <p className="text-xs text-blue-600 mt-0.5">
                      You may also be eligible for other schemes. Explore more to know!
                    </p>
                  </div>
                </div>
                <button className="bg-white border border-gray-200 text-gray-700 text-sm font-semibold px-5 py-2 rounded-lg hover:bg-gray-50 whitespace-nowrap flex items-center gap-1">
                  Explore More
                  <ExternalLink size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


/* ===== SUB-COMPONENTS ===== */

const ProfileRow = ({ label, value, last }) => (
  <div className={`flex justify-between items-center py-1 ${!last ? 'border-b border-gray-50' : ''}`}>
    <span className="text-gray-500 font-medium">{label}</span>
    <span className="text-gray-800 font-semibold text-right max-w-[140px] truncate">{value}</span>
  </div>
);

const EmptyState = ({ text }) => (
  <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
    <Info className="mx-auto text-gray-300 mb-3" size={40} />
    <p className="text-gray-500 font-medium">{text}</p>
  </div>
);

const SchemeCard = ({
  scheme,
  status,
  isExpanded,
  onToggle,
  onAIExplain,
  aiExplanation,
  loadingAI
}) => {
  const catInfo = CATEGORY_MAP[scheme.category] || { icon: FileText, bg: 'bg-gray-50', text: 'text-gray-600' };
  const Icon = catInfo.icon;
  const isEligible = status === 'eligible';

  return (
    <div
      className={`bg-white rounded-2xl border shadow-sm transition-shadow hover:shadow-md animate-slide-up ${
        isEligible ? 'border-gray-100' : 'border-orange-100'
      }`}
    >
      <div className="p-5 flex flex-col sm:flex-row gap-5">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-full ${isEligible ? catInfo.bg : 'bg-orange-50'} flex items-center justify-center flex-shrink-0`}>
          <Icon className={isEligible ? catInfo.text : 'text-orange-500'} size={26} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
            <h3 className={`text-[16px] font-bold ${isEligible ? 'text-navy-600' : 'text-orange-900'}`}>
              {scheme.schemeName}
            </h3>
            <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
              isEligible
                ? 'bg-green-100 text-green-800 border-green-200'
                : 'bg-orange-100 text-orange-800 border-orange-200'
            }`}>
              {isEligible ? 'Eligible' : 'Almost Eligible'}
            </span>
          </div>
          <p className="text-[13.5px] text-gray-600 leading-relaxed mb-2">
            {scheme.benefits}
          </p>
          <button
            onClick={onToggle}
            className="text-blue-600 text-[13px] font-semibold hover:underline flex items-center gap-1"
          >
            {isExpanded ? 'Show Less' : 'Read More'}
            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 sm:w-40 flex-shrink-0 justify-center">
          <button
            onClick={onToggle}
            className={`w-full border font-semibold text-[13px] py-2.5 rounded-lg transition-colors ${
              isEligible
                ? 'border-blue-600 text-blue-600 hover:bg-blue-50'
                : 'border-orange-500 text-orange-600 hover:bg-orange-50'
            }`}
          >
            View Details
          </button>
          <a
            href={scheme.officialWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-1.5 text-gray-500 text-[12px] font-medium hover:text-blue-600 transition-colors py-1"
          >
            Official Website <ExternalLink size={12} />
          </a>
          <button
  onClick={() => onAIExplain(scheme)}
  className="w-full bg-purple-600 text-white py-2 rounded-lg text-xs font-semibold hover:bg-purple-700 transition-colors"
>
  {loadingAI?.[scheme.id]
    ? "Generating..."
    : "✨ AI Explanation"}
</button>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t border-gray-100 mx-5 mb-5">
          <div className="bg-slate-50 rounded-xl p-5 mt-4 space-y-4">
            <DetailSection title="📋 How to Apply" content={scheme.howToApply} />
            <DetailSection title="📎 Required Documents">
              <ul className="list-disc list-inside space-y-1">
                {scheme.requiredDocuments.map((doc, i) => (
                  <li key={i} className="text-[13px] text-gray-600">{doc}</li>
                ))}
              </ul>
            </DetailSection>
            <DetailSection title="📝 Special Rules" content={scheme.eligibilityCriteria.specialRules} />
            <DetailSection title="ℹ️ Source" content={scheme.sourceNote} />
            {aiExplanation?.[scheme.id] && (
  <DetailSection
    title="🤖 AI Explanation"
    content={aiExplanation[scheme.id]}
  />
)}
          </div>
        </div>
      )}
    </div>
  );
};

const DetailSection = ({ title, content, children }) => (
  <div>
    <h4 className="text-[13px] font-bold text-navy-600 mb-1">{title}</h4>
    {content && <p className="text-[13px] text-gray-600 leading-relaxed">{content}</p>}
    {children}
  </div>
);

export default ResultsPage;

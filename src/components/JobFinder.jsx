import React, { useState, useEffect, useCallback } from 'react';
import {
  Search, Briefcase, MapPin, GraduationCap, Calendar, Clock,
  ExternalLink, CheckCircle2, AlertTriangle, XCircle, Filter, Bookmark, BookmarkCheck, RotateCcw
} from 'lucide-react';
import { api } from '../api';

const QUALIFICATIONS = [
  "All Qualifications", "B.Tech / B.E", "Graduation (Any Stream)", "Diploma", "M.Tech / M.E", "10th / 12th Pass"
];

const BRANCHES = [
  "All Branches", "Computer Science / IT", "Electronics & Comm", "Mechanical", "Civil", "Electrical"
];

const STATES = [
  "All Locations", "Andhra Pradesh", "All India", "Delhi", "Karnataka", "Maharashtra", "Tamil Nadu", "Telangana"
];

const JobFinder = ({ onSaveJob }) => {
  const [query, setQuery] = useState('');
  const [qualification, setQualification] = useState('All Qualifications');
  const [branch, setBranch] = useState('All Branches');
  const [location, setLocation] = useState('All Locations');
  
  const [activeTab, setActiveTab] = useState('active'); // 'active' or 'expired'
  const [jobsData, setJobsData] = useState({ active_jobs: [], expired_jobs: [] });
  const [loading, setLoading] = useState(false);
  const [savedJobIds, setSavedJobIds] = useState(new Set());

  const fetchJobs = useCallback(async (currentQuery = query, currentQual = qualification, currentBranch = branch, currentLoc = location) => {
    setLoading(true);
    try {
      const res = await api.searchJobs(currentQuery, {
        qualification: currentQual === "All Qualifications" ? "" : currentQual,
        branch: currentBranch === "All Branches" ? "" : currentBranch,
        location: currentLoc === "All Locations" ? "" : currentLoc,
      });
      setJobsData({
        active_jobs: res.active_jobs || [],
        expired_jobs: res.expired_jobs || []
      });
    } catch (err) {
      console.warn("Failed to fetch jobs:", err);
    } finally {
      setLoading(false);
    }
  }, [query, qualification, branch, location]);

  useEffect(() => {
    fetchJobs();
    api.getFavorites().then(res => {
      if (res && res.favorites) {
        const jobFavs = res.favorites.filter(f => f.item_type === 'job').map(f => String(f.item_id));
        setSavedJobIds(new Set(jobFavs));
      }
    }).catch(() => {});
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchJobs(query, qualification, branch, location);
  };

  const handleQualificationChange = (val) => {
    setQualification(val);
    fetchJobs(query, val, branch, location);
  };

  const handleBranchChange = (val) => {
    setBranch(val);
    fetchJobs(query, qualification, val, location);
  };

  const handleLocationChange = (val) => {
    setLocation(val);
    fetchJobs(query, qualification, branch, val);
  };

  const handleResetFilters = () => {
    setQuery('');
    setQualification('All Qualifications');
    setBranch('All Branches');
    setLocation('All Locations');
    fetchJobs('', 'All Qualifications', 'All Branches', 'All Locations');
  };

  const handleToggleSave = async (job) => {
    const isSaved = savedJobIds.has(job.id);
    if (isSaved) {
      try {
        await api.removeFavorite('job', job.id);
        setSavedJobIds(prev => {
          const next = new Set(prev);
          next.delete(job.id);
          return next;
        });
      } catch (e) {}
    } else {
      try {
        await api.addFavorite('job', job.id, job);
        setSavedJobIds(prev => new Set(prev).add(job.id));
        if (onSaveJob) onSaveJob(job);
      } catch (e) {}
    }
  };

  const currentList = activeTab === 'active' ? jobsData.active_jobs : jobsData.expired_jobs;

  return (
    <div className="min-h-screen bg-[#F0F5FF] py-6 px-4">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ===== HERO / SEARCH SECTION ===== */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 font-bold">
              <Briefcase size={22} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-navy-600">
                SevaSetu Naukri — Government Job Finder
              </h1>
              <p className="text-xs text-gray-500 font-medium">
                Real-time web search engine for active government job recruitments on official (.gov.in / .nic.in) portals.
              </p>
            </div>
          </div>

          {/* Natural Language Search Input */}
          <form onSubmit={handleSearchSubmit} className="mt-5">
            <div className="relative flex items-center">
              <Search className="absolute left-4 text-gray-400" size={20} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jobs e.g. 'B.Tech CSE government jobs', 'Jobs in Andhra Pradesh'"
                className="w-full pl-12 pr-32 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-2 bg-navy-600 hover:bg-navy-700 text-white font-bold px-6 py-2.5 rounded-lg text-sm transition-all shadow-sm flex items-center gap-1.5"
              >
                <Search size={16} />
                Search
              </button>
            </div>
          </form>

          {/* Quick Filters Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-gray-100">
            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Qualification</label>
              <select
                value={qualification}
                onChange={(e) => handleQualificationChange(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-semibold outline-none focus:border-blue-500 cursor-pointer"
              >
                {QUALIFICATIONS.map(q => <option key={q} value={q}>{q}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Branch</label>
              <select
                value={branch}
                onChange={(e) => handleBranchChange(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-semibold outline-none focus:border-blue-500 cursor-pointer"
              >
                {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-600 mb-1">Location / State</label>
              <select
                value={location}
                onChange={(e) => handleLocationChange(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-semibold outline-none focus:border-blue-500 cursor-pointer"
              >
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={() => fetchJobs(query, qualification, branch, location)}
                className="flex-1 bg-navy-600 hover:bg-navy-700 text-white font-bold py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1 shadow-sm"
              >
                <Filter size={14} />
                Apply Filters
              </button>

              <button
                type="button"
                onClick={handleResetFilters}
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold px-3 py-2 rounded-lg text-xs transition-colors"
                title="Reset all filters"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* ===== RESULTS SECTION ===== */}
        <div>
          {/* Tabs: Active vs Expired Jobs */}
          <div className="flex border-b-2 border-gray-200 mb-5">
            <button
              onClick={() => setActiveTab('active')}
              className={`px-6 py-3 text-sm font-semibold border-b-[3px] -mb-[2px] rounded-t-lg transition-all ${
                activeTab === 'active'
                  ? 'border-blue-700 text-blue-800 bg-blue-50'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              Active Recruitment ({jobsData.active_jobs.length})
            </button>
            <button
              onClick={() => setActiveTab('expired')}
              className={`px-6 py-3 text-sm font-semibold border-b-[3px] -mb-[2px] rounded-t-lg transition-all ${
                activeTab === 'expired'
                  ? 'border-orange-500 text-orange-800 bg-orange-50'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              Expired / Closed ({jobsData.expired_jobs.length})
            </button>
          </div>

          {loading ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-10 h-10 border-4 border-navy-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm font-medium text-gray-600">Searching real-time official government portals...</p>
            </div>
          ) : currentList.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <Briefcase className="mx-auto text-gray-300 mb-3" size={44} />
              <p className="text-gray-600 font-bold text-base mb-1">No recruitment notifications found for selected filters</p>
              <p className="text-gray-400 text-xs">Try resetting or adjusting your search query or filters.</p>
              <button
                onClick={handleResetFilters}
                className="mt-4 inline-flex items-center gap-1.5 bg-navy-600 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm"
              >
                <RotateCcw size={14} />
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {currentList.map((job) => {
                const isSaved = savedJobIds.has(job.id);
                const verification = job.verification || {};

                return (
                  <div
                    key={job.id}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-all animate-slide-up"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-gray-100">
                      <div>
                        {/* Status Badge */}
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${verification.badge_class || 'bg-green-100 text-green-800 border-green-200'}`}>
                            <CheckCircle2 size={12} />
                            {verification.status || '✓ Official Source Verified'}
                          </span>

                          <span className="text-[11px] font-medium text-gray-400">
                            Last Verified: {job.last_verified || 'Live Search'}
                          </span>
                        </div>

                        {/* Title & Organization */}
                        <h2 className="text-xl font-bold text-navy-600 leading-snug">
                          {job.job_title}
                        </h2>
                        <p className="text-sm font-semibold text-gray-700 mt-0.5">
                          {job.organization} — <span className="text-gray-500 font-normal">{job.department}</span>
                        </p>
                      </div>

                      {/* Bookmark button */}
                      <button
                        onClick={() => handleToggleSave(job)}
                        className={`p-2.5 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-semibold self-start ${
                          isSaved
                            ? 'bg-blue-50 border-blue-200 text-blue-700'
                            : 'bg-white border-gray-200 text-gray-500 hover:text-blue-700 hover:bg-gray-50'
                        }`}
                      >
                        {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                        <span>{isSaved ? 'Saved' : 'Save Job'}</span>
                      </button>
                    </div>

                    {/* Job Information Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 py-4 text-xs">
                      <div>
                        <span className="block text-gray-400 font-medium">Qualification</span>
                        <span className="font-semibold text-gray-800">{job.qualification}</span>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-medium">Eligible Branch</span>
                        <span className="font-semibold text-gray-800">{job.eligible_branch}</span>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-medium">Vacancies</span>
                        <span className="font-semibold text-emerald-700">{job.vacancies}</span>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-medium">Application Deadline</span>
                        <span className={`font-semibold ${job.is_expired ? 'text-red-600' : 'text-navy-600'}`}>
                          {job.deadline} {job.is_expired && '(Expired)'}
                        </span>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-medium">Experience</span>
                        <span className="font-semibold text-gray-800">{job.experience}</span>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-medium">Salary / Pay Scale</span>
                        <span className="font-semibold text-gray-800">{job.salary}</span>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-medium">Age Limit</span>
                        <span className="font-semibold text-gray-800">{job.age_limit}</span>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-medium">Location</span>
                        <span className="font-semibold text-gray-800">{job.location}</span>
                      </div>
                    </div>

                    {/* Additional Details */}
                    <div className="bg-slate-50 rounded-xl p-3.5 text-xs space-y-1.5 border border-slate-100 mb-4">
                      <p><span className="font-bold text-gray-700">Selection Process:</span> <span className="text-gray-600">{job.selection_process}</span></p>
                      <p><span className="font-bold text-gray-700">Application Fee:</span> <span className="text-gray-600">{job.application_fee}</span></p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <a
                        href={job.notification_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-white border border-navy-600 text-navy-600 hover:bg-navy-50 font-bold py-2.5 rounded-xl text-xs text-center transition-all flex items-center justify-center gap-1.5"
                      >
                        <ExternalLink size={14} />
                        View Official Notification
                      </a>
                      
                      <a
                        href={job.application_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-navy-600 hover:bg-navy-700 text-white font-bold py-2.5 rounded-xl text-xs text-center transition-all shadow-md flex items-center justify-center gap-1.5"
                      >
                        <ExternalLink size={14} />
                        Apply on Official Website
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default JobFinder;

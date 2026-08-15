import React, { useEffect, useState } from 'react';
import { Bookmark, Trash2, ExternalLink, ArrowLeft } from 'lucide-react';
import { api } from '../api';

const SavedItemsPage = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('schemes'); // 'schemes' or 'jobs'
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const res = await api.getFavorites();
      setFavorites(res.favorites || []);
    } catch (e) {
      console.warn("Failed to load favorites:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemove = async (item_type, item_id) => {
    try {
      await api.removeFavorite(item_type, item_id);
      setFavorites(prev => prev.filter(f => !(f.item_type === item_type && f.item_id === item_id)));
    } catch (e) {
      alert("Failed to remove item");
    }
  };

  const savedSchemes = favorites.filter(f => f.item_type === 'scheme');
  const savedJobs = favorites.filter(f => f.item_type === 'job');

  return (
    <div className="min-h-screen bg-[#F0F5FF] py-6 px-4">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header Bar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 rounded-xl text-gray-500 hover:text-navy-600 hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              <Bookmark className="text-blue-700" size={22} />
              <h1 className="text-xl font-bold text-navy-600">
                Your Saved Opportunities
              </h1>
            </div>
          </div>
          <button
            onClick={onBack}
            className="text-xs font-bold text-navy-600 hover:underline"
          >
            Back to Application
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b-2 border-gray-200">
          <button
            onClick={() => setActiveTab('schemes')}
            className={`px-6 py-3 text-sm font-semibold border-b-[3px] -mb-[2px] rounded-t-lg transition-all ${
              activeTab === 'schemes'
                ? 'border-blue-700 text-blue-800 bg-blue-50'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            Saved Schemes ({savedSchemes.length})
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-6 py-3 text-sm font-semibold border-b-[3px] -mb-[2px] rounded-t-lg transition-all ${
              activeTab === 'jobs'
                ? 'border-blue-700 text-blue-800 bg-blue-50'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            Saved Jobs ({savedJobs.length})
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-8 h-8 border-4 border-navy-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-600">Loading saved items...</p>
          </div>
        ) : activeTab === 'schemes' ? (
          savedSchemes.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <p className="text-gray-500 font-medium text-sm">No saved government schemes yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedSchemes.map(item => {
                const scheme = typeof item.item_data === 'object' && item.item_data ? item.item_data : (typeof item.item_data === 'string' ? JSON.parse(item.item_data) : item);
                return (
                  <div key={item.id || item.item_id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-navy-600 text-base">{scheme.schemeName || scheme.title || "Government Scheme"}</h3>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{scheme.benefits || "Official Government Scheme benefits and welfare program."}</p>
                      {scheme.officialWebsiteUrl && (
                        <a
                          href={scheme.officialWebsiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline mt-2"
                        >
                          Official Website <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                    <button
                      onClick={() => handleRemove('scheme', item.item_id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          )
        ) : (
          savedJobs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <p className="text-gray-500 font-medium text-sm">No saved government jobs yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedJobs.map(item => {
                const job = typeof item.item_data === 'object' && item.item_data ? item.item_data : (typeof item.item_data === 'string' ? JSON.parse(item.item_data) : item);
                return (
                  <div key={item.id || item.item_id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-navy-600 text-base">{job.job_title || job.title || "Government Job Recruitment"}</h3>
                      <p className="text-xs font-semibold text-gray-700 mt-0.5">{job.organization || "Official Government Organization"}</p>
                      <p className="text-xs text-gray-500 mt-1">Deadline: {job.deadline || "Active"} | Vacancies: {job.vacancies || "As specified"}</p>
                      <div className="flex items-center gap-3 mt-3">
                        {job.notification_url && (
                          <a
                            href={job.notification_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                          >
                            Notification <ExternalLink size={12} />
                          </a>
                        )}
                        {(job.application_url || job.official_website) && (
                          <a
                            href={job.application_url || job.official_website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                          >
                            Apply Link <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemove('job', item.item_id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default SavedItemsPage;

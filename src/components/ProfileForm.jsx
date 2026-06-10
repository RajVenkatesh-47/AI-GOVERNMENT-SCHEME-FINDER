import React, { useState } from 'react';
import { Calendar, User, Briefcase, MapPin, IndianRupee, Tag, Shield, Search, UserCircle } from 'lucide-react';
import Emblem from './Emblem';

const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

const OCCUPATIONS = [
  "Farmer", "Student", "Salaried", "Self-employed",
  "Unemployed", "Small Business Owner", "Senior Citizen",
];

const ProfileForm = ({ profile, setProfile, onSubmit }) => {
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!profile.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!profile.age || parseInt(profile.age) <= 0) newErrors.age = 'Valid age is required';
    if (!profile.gender) newErrors.gender = 'Gender is required';
    if (!profile.occupation) newErrors.occupation = 'Occupation is required';
    if (!profile.state) newErrors.state = 'State is required';
    if (!profile.annualIncome || parseInt(profile.annualIncome) < 0) newErrors.annualIncome = 'Income is required';
    if (!profile.category) newErrors.category = 'Category is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit();
    }
  };

  return (
    <div
  className="min-h-screen flex flex-col items-center py-8 px-4 relative"
  style={{
    backgroundImage: "url('/assets/form-bg.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  }}
>
      <div className="relative z-10 w-full max-w-[780px] flex flex-col items-center">
        {/* Emblem */}
        <Emblem size={70} />

        {/* Heading */}
        <h2 className="text-[32px] font-bold text-navy-600 mt-3 mb-2">
          Tell us about yourself
        </h2>
        <div className="w-14 h-1 bg-navy-600 rounded-full mb-7" />

        {/* Form Card */}
        <div className="glass-card rounded-2xl shadow-xl w-full p-8 md:p-10">
          {/* Full Name — full width */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
            <div className="relative">
              <UserCircle className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={profile.fullName}
                onChange={e => handleChange('fullName', e.target.value)}
                placeholder="Enter your full name"
                className={`w-full pl-11 pr-4 py-3 rounded-xl border ${errors.fullName ? 'border-red-400 ring-1 ring-red-200' : 'border-gray-300'} focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none text-sm transition-all`}
              />
            </div>
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            {/* Age */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Age</label>
              <div className="relative">
                <input
                  type="number"
                  value={profile.age}
                  onChange={e => handleChange('age', e.target.value)}
                  placeholder="Enter your age"
                  className={`w-full pl-4 pr-10 py-3 rounded-xl border ${errors.age ? 'border-red-400 ring-1 ring-red-200' : 'border-gray-300'} focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none text-sm transition-all`}
                />
                <Calendar className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>
              {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Gender</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 z-10" size={18} />
                <select
                  value={profile.gender}
                  onChange={e => handleChange('gender', e.target.value)}
                  className={`w-full pl-11 pr-10 py-3 rounded-xl border ${errors.gender ? 'border-red-400 ring-1 ring-red-200' : 'border-gray-300'} focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none text-sm bg-white transition-all cursor-pointer`}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronIcon />
              </div>
              {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
            </div>

            {/* Occupation */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Occupation</label>
              <div className="relative">
                <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 z-10" size={18} />
                <select
                  value={profile.occupation}
                  onChange={e => handleChange('occupation', e.target.value)}
                  className={`w-full pl-11 pr-10 py-3 rounded-xl border ${errors.occupation ? 'border-red-400 ring-1 ring-red-200' : 'border-gray-300'} focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none text-sm bg-white transition-all cursor-pointer`}
                >
                  <option value="">Select Occupation</option>
                  {OCCUPATIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
                <ChevronIcon />
              </div>
              {errors.occupation && <p className="text-red-500 text-xs mt-1">{errors.occupation}</p>}
            </div>

            {/* State */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">State</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 z-10" size={18} />
                <select
                  value={profile.state}
                  onChange={e => handleChange('state', e.target.value)}
                  className={`w-full pl-11 pr-10 py-3 rounded-xl border ${errors.state ? 'border-red-400 ring-1 ring-red-200' : 'border-gray-300'} focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none text-sm bg-white transition-all cursor-pointer`}
                >
                  <option value="">Select State</option>
                  {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <ChevronIcon />
              </div>
              {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
            </div>

            {/* Annual Income */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Annual Family Income (₹)</label>
              <div className="relative">
                <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="number"
                  value={profile.annualIncome}
                  onChange={e => handleChange('annualIncome', e.target.value)}
                  placeholder="Enter annual income"
                  className={`w-full pl-11 pr-10 py-3 rounded-xl border ${errors.annualIncome ? 'border-red-400 ring-1 ring-red-200' : 'border-gray-300'} focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none text-sm transition-all`}
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">₹</span>
              </div>
              {errors.annualIncome && <p className="text-red-500 text-xs mt-1">{errors.annualIncome}</p>}
            </div>

            {/* Privacy Note */}
            <div className="flex items-start">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3 mt-6 w-full">
                <Shield className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                <p className="text-[13px] text-gray-600 leading-relaxed">
                  All information is safe and used only to match schemes relevant to you.
                </p>
              </div>
            </div>

            {/* Category — full width */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
              <div className="relative md:w-1/2">
                <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 z-10" size={18} />
                <select
                  value={profile.category}
                  onChange={e => handleChange('category', e.target.value)}
                  className={`w-full pl-11 pr-10 py-3 rounded-xl border ${errors.category ? 'border-red-400 ring-1 ring-red-200' : 'border-gray-300'} focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none text-sm bg-white transition-all cursor-pointer`}
                >
                  <option value="">Select Category</option>
                  <option value="General">General</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>
                <ChevronIcon />
              </div>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full mt-8 bg-navy-600 hover:bg-navy-700 text-white py-4 rounded-xl font-bold text-[16px] shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Search size={20} />
            Find My Schemes
          </button>
        </div>
      </div>

    </div>
  );
};

const ChevronIcon = () => (
  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  </div>
);

export default ProfileForm;

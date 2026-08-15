import React, { useState } from 'react';
import { Lock, Eye, EyeOff, User, Mail, Shield } from 'lucide-react';
import Emblem from './Emblem';
import WaveBackground from './WaveBackground';
import { api, setAuthToken, setStoredUser } from '../api';

const LoginPage = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (isRegister) {
      if (!fullName.trim()) return setError('Full Name is required');
      if (!email.trim() || !email.includes('@')) return setError('Valid Email address is required');
      if (!password || password.length < 6) return setError('Password must be at least 6 characters long');
      if (password !== confirmPassword) return setError('Passwords do not match');

      setLoading(true);
      try {
        const res = await api.register(fullName, email, password);
        setAuthToken(res.access_token);
        setStoredUser(res.user);
        setSuccessMsg('Account created successfully!');
        setTimeout(() => {
          onLoginSuccess(res.user);
        }, 500);
      } catch (err) {
        setError(err.message || 'Registration failed');
      } finally {
        setLoading(false);
      }
    } else {
      if (!email.trim()) return setError('Please enter your Mobile Number or Email');
      if (!password) return setError('Please enter your password');

      setLoading(true);
      try {
        const res = await api.login(email, password);
        setAuthToken(res.access_token);
        setStoredUser(res.user);
        onLoginSuccess(res.user);
      } catch (err) {
        setError(err.message || 'Invalid email or password');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="page-bg india-gate-bg flex flex-col items-center justify-center min-h-screen px-4 py-8 relative">
      {/* Main Container */}
      <div className="relative z-10 flex flex-col items-center max-w-md w-full my-auto">
        {/* Ashoka Three Lions Emblem */}
        <Emblem size={80} />

        {/* Title */}
        <h1 className="text-3xl md:text-[34px] font-black text-navy-600 mt-3 text-center tracking-tight leading-tight">
          SevaSetu Portal Login
        </h1>
        <p className="text-gray-600 text-sm md:text-[15px] font-medium mt-1.5 mb-6 text-center">
          Access your personalized government services securely.
        </p>

        {/* Card Box */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 w-full transition-all">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium text-center">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-xs font-medium text-center">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {isRegister ? 'Email Address' : 'Mobile Number / Username / Email'}
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isRegister ? "name@example.com" : "Mobile Number / Username"}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm Password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                  />
                </div>
              </div>
            )}

            {!isRegister && (
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-gray-300 text-blue-700 focus:ring-blue-500 w-4 h-4 cursor-pointer"
                  />
                  Remember Me
                </label>
                <button
                  type="button"
                  onClick={() => alert("Password reset link sent to your registered email/mobile.")}
                  className="text-xs font-semibold text-blue-700 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-navy-600 hover:bg-navy-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-all text-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : isRegister ? (
                'Register Now'
              ) : (
                'Login'
              )}
            </button>
          </form>

          {/* Toggle between Login and Register */}
          <div className="text-center mt-5 pt-4 border-t border-gray-100">
            {isRegister ? (
              <p className="text-xs text-gray-600 font-medium">
                Already have an account?{' '}
                <button
                  onClick={() => { setIsRegister(false); setError(''); }}
                  className="font-bold text-navy-600 hover:underline ml-1"
                >
                  Login
                </button>
              </p>
            ) : (
              <p className="text-xs text-gray-600 font-medium">
                New User?{' '}
                <button
                  onClick={() => { setIsRegister(true); setError(''); }}
                  className="font-bold text-navy-600 hover:underline ml-1"
                >
                  Register Now
                </button>
              </p>
            )}
          </div>
        </div>

        {/* Bottom security pill badge */}
        <div className="mt-8 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full px-5 py-2 flex items-center gap-2 shadow-sm">
          <Shield className="text-blue-700" size={15} />
          <span className="text-xs font-semibold text-gray-700">Secure & Privacy First</span>
        </div>
      </div>

      <WaveBackground />
    </div>
  );
};

export default LoginPage;

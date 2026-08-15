import React, { useState, useCallback, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import ModuleSelectionPage from './components/ModuleSelectionPage';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import ProfileForm from './components/ProfileForm';
import ProcessingPage from './components/ProcessingPage';
import ResultsPage from './components/ResultsPage';
import JobFinder from './components/JobFinder';
import SavedItemsPage from './components/SavedItemsPage';

import { matchSchemes } from './utils/eligibilityMatcher';
import { api, getStoredUser, setAuthToken, setStoredUser } from './api';

function App() {
  const [user, setUser] = useState(null);
  const [viewState, setViewState] = useState('login'); // 'login', 'module-select', 'yojana', 'naukri', 'saved'
  const [yojanaPage, setYojanaPage] = useState('landing'); // 'landing', 'form', 'processing', 'results'

  const [profile, setProfile] = useState({
    fullName: '',
    age: '',
    gender: '',
    occupation: '',
    state: '',
    annualIncome: '',
    category: '',
  });

  const [results, setResults] = useState({ eligible: [], almostEligible: [] });

  // Auto-restore session from stored JWT user
  useEffect(() => {
    const existingUser = getStoredUser();
    if (existingUser) {
      setUser(existingUser);
      setViewState('module-select');
    }
  }, []);

  const handleLoginSuccess = useCallback((loggedUser) => {
    setUser(loggedUser);
    setViewState('module-select');
  }, []);

  const handleLogout = useCallback(() => {
    setAuthToken(null);
    setStoredUser(null);
    setUser(null);
    setViewState('login');
    setYojanaPage('landing');
  }, []);

  const handleSelectModule = useCallback((moduleName) => {
    if (!moduleName) {
      setViewState('module-select');
    } else if (moduleName === 'yojana') {
      setViewState('yojana');
      setYojanaPage('landing');
    } else if (moduleName === 'naukri') {
      setViewState('naukri');
    }
  }, []);

  const handleOpenSaved = useCallback(() => {
    setViewState('saved');
  }, []);

  // Yojana sub-flow callbacks
  const handleGetStarted = useCallback(() => {
    setYojanaPage('form');
  }, []);

  const handleFormSubmit = useCallback(async () => {
    setYojanaPage('processing');
    try {
      const liveRes = await api.recommendSchemes(profile);
      if (liveRes && liveRes.eligible) {
        setResults(liveRes);
      } else {
        const localMatched = matchSchemes(profile);
        setResults(localMatched);
      }
    } catch (e) {
      const localMatched = matchSchemes(profile);
      setResults(localMatched);
    }
  }, [profile]);

  const handleProcessingComplete = useCallback(() => {
    setYojanaPage('results');
  }, []);

  const handleStartOver = useCallback(() => {
    setProfile({
      fullName: user?.fullName || '',
      age: '',
      gender: '',
      occupation: '',
      state: '',
      annualIncome: '',
      category: '',
    });
    setResults({ eligible: [], almostEligible: [] });
    setYojanaPage('landing');
  }, [user]);

  return (
    <div className="font-sans antialiased text-gray-900 min-h-screen flex flex-col">
      {/* Show Navbar when inside an active module or saved items */}
      {(viewState === 'yojana' || viewState === 'naukri' || viewState === 'saved') && (
        <Navbar
          activeModule={viewState}
          onSwitchModule={handleSelectModule}
          onOpenSaved={handleOpenSaved}
          onLogout={handleLogout}
        />
      )}

      {/* Main View Router */}
      <main className="flex-1">
        {viewState === 'login' && (
          <LoginPage onLoginSuccess={handleLoginSuccess} />
        )}

        {viewState === 'module-select' && (
          <ModuleSelectionPage
            user={user}
            onSelectModule={handleSelectModule}
            onOpenSaved={handleOpenSaved}
            onLogout={handleLogout}
          />
        )}

        {viewState === 'yojana' && (
          <div>
            {yojanaPage === 'landing' && (
              <LandingPage onGetStarted={handleGetStarted} />
            )}
            {yojanaPage === 'form' && (
              <ProfileForm
                profile={profile}
                setProfile={setProfile}
                onSubmit={handleFormSubmit}
              />
            )}
            {yojanaPage === 'processing' && (
              <ProcessingPage
                fullName={profile.fullName || user?.fullName}
                onComplete={handleProcessingComplete}
              />
            )}
            {yojanaPage === 'results' && (
              <ResultsPage
                profile={profile}
                results={results}
                onStartOver={handleStartOver}
              />
            )}
          </div>
        )}

        {viewState === 'naukri' && (
          <JobFinder onSaveJob={() => {}} />
        )}

        {viewState === 'saved' && (
          <SavedItemsPage onBack={() => setViewState('module-select')} />
        )}
      </main>
    </div>
  );
}

export default App;

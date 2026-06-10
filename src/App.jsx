import React, { useState, useCallback } from 'react';
import LandingPage from './components/LandingPage';
import ProfileForm from './components/ProfileForm';
import ProcessingPage from './components/ProcessingPage';
import ResultsPage from './components/ResultsPage';
import { matchSchemes } from './utils/eligibilityMatcher';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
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

  const handleGetStarted = useCallback(() => {
    setCurrentPage('form');
  }, []);

  const handleFormSubmit = useCallback(() => {
    const matched = matchSchemes(profile);
    setResults(matched);
    setCurrentPage('processing');
  }, [profile]);

  const handleProcessingComplete = useCallback(() => {
    setCurrentPage('results');
  }, []);

  const handleStartOver = useCallback(() => {
    setProfile({
      fullName: '',
      age: '',
      gender: '',
      occupation: '',
      state: '',
      annualIncome: '',
      category: '',
    });
    setResults({ eligible: [], almostEligible: [] });
    setCurrentPage('landing');
  }, []);

  return (
    <div className="font-sans antialiased text-gray-900">
      {currentPage === 'landing' && (
        <LandingPage onGetStarted={handleGetStarted} />
      )}
      {currentPage === 'form' && (
        <ProfileForm
          profile={profile}
          setProfile={setProfile}
          onSubmit={handleFormSubmit}
        />
      )}
      {currentPage === 'processing' && (
        <ProcessingPage
          fullName={profile.fullName}
          onComplete={handleProcessingComplete}
        />
      )}
      {currentPage === 'results' && (
        <ResultsPage
          profile={profile}
          results={results}
          onStartOver={handleStartOver}
        />
      )}
    </div>
  );
}

export default App;

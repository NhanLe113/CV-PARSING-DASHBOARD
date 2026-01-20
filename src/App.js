import React from 'react';
import './App.css';
import Header from './components/Header';
import ParsingResult from './components/ParsingResult';
import SkillsSection from './components/SkillsSection';
import CertificatesSection from './components/CertificatesSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import AdditionalInfo from './components/AdditionalInfo';

function App() {
  return (
    <div className="App">
      <Header />
      <div className="container">
        <ParsingResult />
        <div className="content-grid">
          <div className="main-content">
            <SkillsSection />
            <CertificatesSection />
            <ExperienceSection />
          </div>
          <div className="sidebar">
            <EducationSection />
            <AdditionalInfo />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
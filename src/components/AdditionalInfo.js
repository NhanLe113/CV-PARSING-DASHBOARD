import React from 'react';
import './AdditionalInfo.css';
import { FaLanguage, FaGithub, FaLinkedin, FaGlobe, FaSignOutAlt } from 'react-icons/fa';

const AdditionalInfo = () => {
  return (
    <div className="section-card">
      <h3 className="section-title">Additional Information</h3>
      
      <div className="info-section">
        <div className="info-category">
          <h4><FaLanguage className="info-icon" /> Languages</h4>
          <div className="language-tags">
            <span className="language-tag">English</span>
            <span className="language-tag">Spanish</span>
          </div>
        </div>

        <div className="info-category">
          <h4>Links</h4>
          <div className="links-list">
            <a href="https://github.com/johndoe" className="link-item" target="_blank" rel="noopener noreferrer">
              <FaGithub className="link-icon" />
              <span className="link-text">github.com/johndoe</span>
            </a>
            <a href="https://linkedin.com/in/johndoe" className="link-item" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="link-icon" />
              <span className="link-text">linkedin.com/in/johndoe</span>
            </a>
            <a href="https://johndoe.dev" className="link-item" target="_blank" rel="noopener noreferrer">
              <FaGlobe className="link-icon" />
              <span className="link-text">johndoe.dev</span>
            </a>
          </div>
        </div>
      </div>

      <div className="actions-footer">
        <button className="logout-btn">
          <FaSignOutAlt /> LOGOUT
        </button>
        <button className="discard-btn">
          DISCARD CHANGES
        </button>
      </div>
    </div>
  );
};

export default AdditionalInfo;
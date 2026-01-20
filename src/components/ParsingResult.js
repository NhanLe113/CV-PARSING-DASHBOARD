import React from 'react';
import './ParsingResult.css';
import { FaCheckCircle, FaFilePdf } from 'react-icons/fa';

const ParsingResult = () => {
  return (
    <div className="parsing-result">
      <div className="success-header">
        <div className="success-badge">
          <FaCheckCircle /> CV Parsed Successfully!
        </div>
        <div className="file-info">
          <div className="file-details">
            <FaFilePdf className="file-icon" />
            <span className="file-name">my_resume_2024.pdf</span>
          </div>
          <div className="parsed-date">Parsed on: Jan 5, 2026</div>
        </div>
      </div>
      
      <div className="upload-new-section">
        <button className="upload-new-btn">
          + UPLOAD NEW CV
        </button>
      </div>
    </div>
  );
};

export default ParsingResult;
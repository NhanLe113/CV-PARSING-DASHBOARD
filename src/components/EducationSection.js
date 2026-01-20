import React from 'react';
import './EducationSection.css';
import { FaGraduationCap, FaEdit } from 'react-icons/fa';

const EducationSection = () => {
  return (
    <div className="section-card">
      <div className="section-header">
        <h3><FaGraduationCap /> Extracted Education</h3>
      </div>

      <div className="education-item">
        <div className="education-header">
          <h4>Bachelor of Science in Computer Science</h4>
          <button className="edit-btn">
            <FaEdit /> EDIT EDUCATION
          </button>
        </div>
        <div className="education-details">
          <span className="institution">ABC University</span>
          <div className="education-meta">
            <span className="graduation">Expected Graduation: 2027</span>
            <span className="gpa">GPA: 3.8/4.0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
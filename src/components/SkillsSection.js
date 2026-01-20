import React, { useState } from 'react';
import './SkillsSection.css';
import { FaPlus, FaEdit, FaTags } from 'react-icons/fa';

const SkillsSection = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  
  const skillsData = {
    programming: ['JavaScript', 'Python', 'Java', 'C++', 'TypeScript'],
    frameworks: ['React', 'Node.js', 'Express', 'Django', 'Spring Boot'],
    tools: ['Git', 'Docker', 'AWS', 'MongoDB', 'PostgreSQL']
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      alert(`Skill "${newSkill}" added successfully!`);
      setNewSkill('');
      setShowAddForm(false);
    }
  };

  return (
    <div className="section-card">
      <div className="section-header">
        <h3><FaTags className="section-icon" /> Extracted Skills</h3>
        <button className="add-btn" onClick={() => setShowAddForm(true)}>
          <FaPlus /> ADD MISSING SKILLS
        </button>
      </div>

      {showAddForm && (
        <div className="add-form">
          <input
            type="text"
            placeholder="Enter new skill..."
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            className="skill-input"
          />
          <div className="form-actions">
            <button className="save-btn" onClick={handleAddSkill}>Save</button>
            <button className="cancel-btn" onClick={() => setShowAddForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="skills-container">
        <div className="skill-category">
          <h4>Programming Languages</h4>
          <div className="skill-tags">
            {skillsData.programming.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill} <FaEdit className="edit-icon" />
              </span>
            ))}
          </div>
        </div>

        <div className="skill-category">
          <h4>Frameworks & Libraries</h4>
          <div className="skill-tags">
            {skillsData.frameworks.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill} <FaEdit className="edit-icon" />
              </span>
            ))}
          </div>
        </div>

        <div className="skill-category">
          <h4>Tools & Technologies</h4>
          <div className="skill-tags">
            {skillsData.tools.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill} <FaEdit className="edit-icon" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;
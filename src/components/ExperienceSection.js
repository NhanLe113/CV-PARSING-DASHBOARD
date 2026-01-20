import React from 'react';
import './ExperienceSection.css';
import { FaBriefcase, FaPlus } from 'react-icons/fa';

const ExperienceSection = () => {
  const experiences = [
    {
      title: 'Frontend Developer Intern',
      company: 'Tech Company XYZ',
      duration: '3 months',
      period: 'June 2025 - Aug 2025',
      responsibilities: [
        'Developed responsive web applications using React',
        'Collaborated with design team on UI/UX improvements',
        'Implemented RESTful API integrations'
      ]
    },
    {
      title: 'Software Development Volunteer',
      company: 'Student Organization',
      duration: '6 months',
      period: 'Jan 2025 - June 2025',
      responsibilities: [
        'Built web platform for student events',
        'Managed database and backend systems',
        'Mentored junior developers'
      ]
    }
  ];

  return (
    <div className="section-card">
      <div className="section-header">
        <h3><FaBriefcase /> Extracted Experience</h3>
        <button className="add-btn">
          <FaPlus /> Add Experience
        </button>
      </div>

      <div className="experiences-list">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-item">
            <div className="experience-header">
              <div className="experience-title">
                <h4>{exp.title}</h4>
                <span className="company">{exp.company} - {exp.duration}</span>
              </div>
              <span className="period">{exp.period}</span>
            </div>
            <ul className="responsibilities">
              {exp.responsibilities.map((resp, i) => (
                <li key={i}>{resp}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceSection;
import React, { useState } from 'react';
import './CertificatesSection.css';
import { FaCertificate, FaPlus, FaEdit } from 'react-icons/fa';

const CertificatesSection = () => {
  const [certificates, setCertificates] = useState([
    {
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: 'June 2025'
    },
    {
      name: 'Google IT Support Professional Certificate',
      issuer: 'Google',
      date: 'March 2025'
    },
    {
      name: 'Meta Front-End Developer Certificate',
      issuer: 'Meta',
      date: 'January 2025'
    }
  ]);

  return (
    <div className="section-card">
      <div className="section-header">
        <h3><FaCertificate /> Extracted Certificates</h3>
        <button className="add-btn">
          <FaPlus /> Add Certificate
        </button>
      </div>

      <div className="certificates-list">
        {certificates.map((cert, index) => (
          <div key={index} className="certificate-item">
            <div className="certificate-header">
              <h4>{cert.name}</h4>
              <FaEdit className="edit-icon" />
            </div>
            <div className="certificate-details">
              <span className="issuer">Issued by: {cert.issuer}</span>
              <span className="date">Date: {cert.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CertificatesSection;
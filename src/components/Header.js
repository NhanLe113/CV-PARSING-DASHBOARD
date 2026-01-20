import React from 'react';
import './Header.css';
import { FaBell, FaCaretDown, FaUser } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="app-header">
      <div className="logo">
        <span className="logo-text">ISRS</span>
        <span className="logo-sub">CV Parsing System</span>
      </div>
      
      <div className="header-right">
        <button className="upload-btn">
          <span className="btn-icon">+</span>
          UPLOAD NEW CV
        </button>
        
        <div className="notification-icon">
          <FaBell />
          <span className="notification-badge">3</span>
        </div>
        
        <div className="user-profile">
          <div className="user-avatar">
            <FaUser />
          </div>
          <div className="user-details">
            <span className="user-name">John Doe</span>
            <span className="user-role">Recruiter</span>
          </div>
          <FaCaretDown className="dropdown-arrow" />
        </div>
      </div>
    </header>
  );
};

export default Header;
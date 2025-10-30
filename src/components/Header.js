// import logo from '../logo.svg';
import { FaBars } from 'react-icons/fa';
import './Header.css';

import React from 'react';

const Header = ({ onToggleSidebar }) => {
  return (
    <div>
      <header className="app-header">
        <div className="header-content">
          {/* <img src={logo} alt="Logo" className="header-logo" /> */}
          {/* <img src={logo} alt="Logo" className="header-logo" /> */}
          <FaBars className="menu-icon" onClick={onToggleSidebar} />
        </div>
      </header>
    </div>
  );
};

export default Header;
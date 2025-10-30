import React from 'react';
import './SideBar.css';

const Sidebar = ({ isOpen, onClose, onSelectOption }) => {
  let sidebarClass = 'sidebar';
  if (isOpen) {
    sidebarClass += ' open';
  }

  return (
    <div className={sidebarClass}>
      <button className="close-btn" onClick={onClose}>×</button>
      <nav>
        <ul>
          <li>
            <button className="nav-btn" onClick={() => onSelectOption('products')}>
              Products
            </button>
          </li>
          <li>
            <button className="nav-btn" onClick={() => onSelectOption('create-flavor')}>
              Create Flavor
            </button>
          </li>
          <li>
            <button className="nav-btn" onClick={() => onSelectOption('create-bundle')}>
              Create Bundle
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
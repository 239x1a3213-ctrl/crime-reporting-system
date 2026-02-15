import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Header.css';

function Header() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="custom-navbar">

      <div className="container nav-container">

        <NavLink className="navbar-brand custom-brand" to="/">
          🚓 Crime Reporting System
        </NavLink>

        {/* Hamburger */}
        <div 
          className={`hamburger ${menuOpen ? 'open' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className={`nav-buttons ${menuOpen ? 'active' : ''}`}>

          <NavLink 
            to="/report" 
            className={({ isActive }) => 
              isActive ? "nav-link active-link" : "nav-link"
            }
          >
            Report Crime
          </NavLink>

          <NavLink 
            to="/view" 
            className={({ isActive }) => 
              isActive ? "nav-link active-link" : "nav-link"
            }
          >
            View Crimes
          </NavLink>

        </div>

      </div>

    </nav>
  );
}

export default Header;

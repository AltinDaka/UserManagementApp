import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className={`nav-bar ${isMenuOpen ? "open" : ""}`}>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid"> 
          <div className="logo col-12 col-sm-3">
            <img src="https://linkplus-it.com/assets/images/lp-logo.svg" alt="Logo" />
          </div>
          <button
            type="button"
            onClick={toggleMenu}
            className={`menu-btn ${isMenuOpen ? "open" : ""}`}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`navbar-nav ms-auto ${isMenuOpen ? "open" : ""}`}>
            <li><NavLink to="/" onClick={closeMenu} className="nav-link">Users</NavLink></li>
            <li><NavLink to="/add-user" onClick={closeMenu} className="nav-link">Add User</NavLink></li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
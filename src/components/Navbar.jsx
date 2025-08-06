import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Basti Ki Pathshala</div>
      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Our Certificate</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Donate</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
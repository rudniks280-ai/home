import React from 'react';
import './header.css';

export default function Header() {
  return (
    <header className="hd">
      <div className="hd-inner">
        <div className="logo">
          <img src="https://img.icons8.com/fluency/48/house.png" alt="logo" />
          <span>HomeDecor</span>
        </div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="contact-btn">Contact</a>
        </nav>
      </div>
    </header>
  );
}

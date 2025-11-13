import React from 'react';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-inner">
        <h3>HomeDecor</h3>
        <p>📞 Contact: info@homedecor.com | +91 99999 44455</p>
        <div className="small-links">
          <a href="#services">Services</a> • <a href="#projects">Projects</a> • <a href="#about">About</a>
        </div>
        <p className="copy">© 2025 HomeDecor. All rights reserved.</p>
      </div>
    </footer>
  );
}

import React from 'react';
import './about.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        <div className="about-image">
          <img src="https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg" alt="about" />
        </div>
        <div className="about-text">
          <h2>About HomeDecor</h2>
          <p>
            At HomeDecor, we combine creativity and function to design spaces you love living in.
            From concept to installation, our team manages every detail with care and craftsmanship.
          </p>
          <p>Contact us for a free consultation and bring your dream home to life.</p>
        </div>
      </div>
    </section>
  );
}

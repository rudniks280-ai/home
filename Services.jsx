import React from 'react';
import './services.css';

const SERVICES = [
  { title: 'Interior Design', img: 'https://images.pexels.com/photos/259580/pexels-photo-259580.jpeg', desc: 'Tailored living room & bedroom layouts.' },
  { title: 'Custom Furniture', img: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg', desc: 'Handmade furniture for perfect fit.' },
  { title: 'Styling & Decor', img: 'https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg', desc: 'Unique decor pieces and styling.' },
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <h2>Our Services</h2>
      <div className="services-grid">
        {SERVICES.map((s, i) => (
          <div className="service-card" key={i}>
            <div className="img-wrap"><img src={s.img} alt={s.title} /></div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

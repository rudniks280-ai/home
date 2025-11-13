import React from 'react';
import ProjectCard from './ProjectCard';
import './projects.css';

const PROJECTS = [
  { title: 'Modern Living Room', img: 'https://images.pexels.com/photos/259580/pexels-photo-259580.jpeg', desc: 'Neutral palette, natural light.' },
  { title: 'Luxury Bedroom', img: 'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg', desc: 'Cozy textures and soft lighting.' },
  { title: 'Minimal Kitchen', img: 'https://images.pexels.com/photos/534151/pexels-photo-534151.jpeg', desc: 'Clean lines and efficient layout.' },
  { title: 'Dining Area', img: 'https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg', desc: 'Elegant table with ambient lighting.' },
  { title: 'Patio Decor', img: 'https://images.pexels.com/photos/1125130/pexels-photo-1125130.jpeg', desc: 'Outdoor comfort and greenery.' },
  { title: 'Home Office', img: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg', desc: 'Ergonomic and inspiring workspace.' },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2>Our Projects</h2>
      <div className="projects-grid">
        {PROJECTS.map((p, i) => <ProjectCard key={i} project={p} />)}
      </div>
    </section>
  );
}

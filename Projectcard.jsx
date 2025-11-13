import React from 'react';
import './projectcard.css';

export default function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <img src={project.img} alt={project.title} />
      <div className="project-overlay">
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
      </div>
    </div>
  );
}

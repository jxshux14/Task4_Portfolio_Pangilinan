import React, { useState } from "react";

export default function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`project-card ${expanded ? 'expanded' : ''}`}>
      <div 
        className="project-header" 
        onClick={() => setExpanded(!expanded)}
      >
        <div className="project-title-section">
          <h3 className="project-title">{project.title}</h3>
          <span className="project-role">{project.role}</span>
        </div>
        <div className="toggle">{expanded ? '−' : '+'}</div>
      </div>
      
      {expanded && (
        <div className="project-body">
          <p className="project-description">{project.description}</p>
          <p className="project-details">{project.detailedDescription}</p>
          
          <div className="project-technologies">
            <h4>Technologies Used:</h4>
            <div className="tech-tags">
              {project.technologies.map(tech => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
          
          {project.image && (
            <div className="project-image-container">
              <img 
                src={project.image} 
                alt={project.title} 
                className="project-image"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
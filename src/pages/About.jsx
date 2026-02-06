import React from "react";

export default function About() {
  const skills = {
    "Programming": ["HTML", "CSS", "JavaScript", "PHP", "Python", "Java", "C++", "R"],
    "UI/UX Design": ["Figma", "Wireframing", "Prototyping", "Canva"],
    "Database": ["MySQL", "Firebase"],
    "Tools": ["VS Code", "XAMPP", "GitHub", "SAP S/4HANA"],
    "Core Skills": ["Technical Writing", "Research", "Collaboration", "Problem Solving"]
  };

  return (
    <div className="about">
      <h1>About Me</h1>
      <div className="about-content">
        <div className="about-text">
          <p>
            I'm a dedicated IT student specializing in Web and Mobile Application Development 
            at FEU Diliman. With a strong foundation in both technical and creative disciplines, 
            I bridge the gap between functional development and user-centered design.
          </p>
          <p>
            As an Academic Scholar and Top Performing Student, I consistently strive for 
            excellence in both academic and practical applications of technology. My experience 
            spans across UI/UX design, front-end development, and technical writing for 
            various projects and competitions.
          </p>
          
          <h3>Academic Achievements</h3>
          <ul className="achievements">
            <li>Academic Scholar, FEU Diliman (2023–Present)</li>
            <li>Top Performing Student, Rank 7 & 9 in BSIT-WMA (2023-2025)</li>
            <li>Best Infomercial & Poster, Techno Fair Competition (2023-2024)</li>
            <li>2nd Runner Up, Design Thinking Summit (2023-2024)</li>
            <li>With High Honors, Senior High School (2020-2022)</li>
          </ul>
        </div>
        
        <div className="skills-section">
          <h3>Skills & Technologies</h3>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="skill-category">
              <h4>{category}</h4>
              <div className="skill-items">
                {items.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
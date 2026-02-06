import React from "react";
import ProjectCard from "../components/ProjectCard";
import facilitease from "../assets/imgs/facilitease.png";
import cypher from "../assets/imgs/cypher.png";
import enginium from "../assets/imgs/enginium.png";

export default function Projects() {
  const projects = [
    {
      title: "Facilitease",
      description: "Capstone Project - UI/UX Designer, Front-End Developer",
      detailedDescription: "Designed and prototyped user interfaces in Figma, ensuring usability across web and mobile platforms. Created flowcharts, data flow diagrams, and database models using MySQL and Firebase. Collaborated with team to conceptualize features and align designs with client requirements.",
      technologies: ["React", "Figma", "MySQL", "Firebase", "GitHub"],
      image: facilitease,
      role: "UI/UX Designer & Front-End Developer"
    },
    {
      title: "Cypher",
      description: "Technopreneurship Project - Graphic & UI/UX Designer",
      detailedDescription: "Designed UI/UX prototypes in Figma and created branding assets (logos, posters, pubmats) in Canva. Contributed to conceptualizing business ideas and app services. Developed visual materials and pitch decks for project presentations.",
      technologies: ["Figma", "Canva", "Prototyping", "Branding"],
      image: cypher,
      role: "Graphic & UI/UX Designer"
    },
    {
      title: "Enginium",
      description: "Design Thinking - Researcher & Designer",
      detailedDescription: "Conceptualized a web application empowering innovation in tech communities. Contributed to brainstorming sessions and designed interface concepts. Created digital assets and edited project infomercial videos.",
      technologies: ["Canva", "Research", "Concept Design", "Video Editing"],
      image: enginium,
      role: "Researcher & Designer"
    },
  ];

  return (
    <div className="projects-page">
      <h1>My Projects</h1>
      <p className="projects-intro">Here are some of my academic and personal projects that showcase my skills in development and design.</p>
      <div className="projects-container">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </div>
  );
}
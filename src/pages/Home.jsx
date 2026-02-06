import React from "react";
import profile from "../assets/imgs/profile.png";

export default function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <div className="home-text">
          <h2>Hello, I'm</h2>
          <h1>Joshua Pangilinan</h1>
          <h3>Web & Mobile Developer | UI/UX Designer</h3>
          <p>
            Bachelor of Information Technology student at FEU Diliman, 
            specialized in Web and Mobile Application Development. 
            Passionate about creating intuitive interfaces and innovative 
            solutions through code and design.
          </p>
          <div className="quick-info">
            <div className="info-item">
              <strong>📍 Location:</strong>
              <span>Quezon City, Philippines</span>
            </div>
            <div className="info-item">
              <strong>🎓 Education:</strong>
              <span>FEU Diliman (2022-2026)</span>
            </div>
            <div className="info-item">
              <strong>💼 Status:</strong>
              <span>Available for Internship</span>
            </div>
          </div>
        </div>
        <div className="home-image">
          <img src={profile} alt="Joshua Pangilinan" />
        </div>
      </div>
    </div>
  );
}
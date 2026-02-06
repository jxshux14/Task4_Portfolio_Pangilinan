import React from "react";
import Icon from "../components/Icon";

export default function Contact() {
  return (
    <div className="contact">
      <h1>Get In Touch</h1>
      <p className="contact-intro">I'm currently seeking internship opportunities and collaborative projects. Feel free to reach out!</p>
      
      <div className="contact-info">
        <div className="contact-item">
          <div className="contact-icon">
            <Icon name="location_on" className="contact-icon-svg" />
          </div>
          <div className="contact-details">
            <h3>Location</h3>
            <p>Quezon City, Philippines</p>
          </div>
        </div>
        
        <div className="contact-item">
          <div className="contact-icon">
            <Icon name="email" className="contact-icon-svg" />
          </div>
          <div className="contact-details">
            <h3>Email</h3>
            <a href="mailto:trojan1403@gmail.com">trojan1403@gmail.com</a>
          </div>
        </div>
        
        <div className="contact-item">
          <div className="contact-icon">
            <Icon name="phone" className="contact-icon-svg" />
          </div>
          <div className="contact-details">
            <h3>Phone</h3>
            <a href="tel:+639776018994">+63 977 601 8994</a>
          </div>
        </div>
        
        <div className="contact-item">
          <div className="contact-icon">
            <Icon name="link" className="contact-icon-svg" />
          </div>
          <div className="contact-details">
            <h3>LinkedIn</h3>
            <a href="https://www.linkedin.com/in/joshua-pangilinan-023842383/" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/joshua-pangilinan
            </a>
          </div>
        </div>
        
        <div className="contact-item">
          <div className="contact-icon">
            <Icon name="code" className="contact-icon-svg" />
          </div>
          <div className="contact-details">
            <h3>GitHub</h3>
            <a href="https://github.com/jxshux14" target="_blank" rel="noopener noreferrer">
              github.com/joshua-pangilinan
            </a>
          </div>
        </div>
      </div>
      
      <div className="contact-form">
        <h3><Icon name="send" /> Send a Message</h3>
        <form>
          <div className="form-group with-icon">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group with-icon">
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="form-group with-icon">
            <textarea placeholder="Your Message" rows="4" required></textarea>
          </div>
          <button type="submit">
            <Icon name="send" /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
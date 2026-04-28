import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer>
    <div className="footer-grid">
      <div className="footer-brand">
        <h3>🏥 MedCare<span>Plus</span></h3>
        <p>Delivering world-class healthcare with compassion and innovation. Your health is our priority — 24/7, 365 days a year.</p>
        <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
          <span style={{ background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: 20, fontSize: '0.8rem' }}>📞 1-800-MEDCARE</span>
          <span style={{ background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: 20, fontSize: '0.8rem' }}>📧 info@medcareplus.com</span>
        </div>
      </div>
      <div className="footer-col">
        <h4>Services</h4>
        <ul>
          <li><Link to="/departments">Departments</Link></li>
          <li><Link to="/doctors">Find a Doctor</Link></li>
          <li><Link to="/register">Book Appointment</Link></li>
          <li><a href="#">Emergency Care</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>Hospital</h4>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">News & Events</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Research</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>Support</h4>
        <ul>
          <li><a href="#">Patient Portal</a></li>
          <li><a href="#">Insurance</a></li>
          <li><a href="#">FAQ</a></li>
          <li><a href="#">Contact Us</a></li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} MedCarePlus Hospital. All rights reserved. | Privacy Policy | Terms of Service</p>
    </div>
  </footer>
);

export default Footer;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Footer from '../components/Footer';

const MOCK_DEPTS = [
  { id: 1, name: 'Cardiology', icon: '❤️', description: 'Heart and cardiovascular care', doctors: 12 },
  { id: 2, name: 'Neurology', icon: '🧠', description: 'Brain and nervous system', doctors: 8 },
  { id: 3, name: 'Orthopedics', icon: '🦴', description: 'Bones, joints and muscles', doctors: 10 },
  { id: 4, name: 'Pediatrics', icon: '👶', description: "Children's health care", doctors: 15 },
  { id: 5, name: 'Oncology', icon: '🔬', description: 'Cancer diagnosis and treatment', doctors: 9 },
  { id: 6, name: 'Emergency', icon: '🚨', description: '24/7 emergency services', doctors: 20 },
  { id: 7, name: 'Gynecology', icon: '🌸', description: "Women's health services", doctors: 11 },
  { id: 8, name: 'Dermatology', icon: '💊', description: 'Skin, hair and nail care', doctors: 7 },
];

const TESTIMONIALS = [
  { name: 'Sarah Johnson', text: 'Exceptional care from start to finish. The doctors are incredibly knowledgeable and compassionate.', rating: 5 },
  { name: 'Michael Chen', text: 'The booking system is so easy to use. I got an appointment the same day. Highly recommend!', rating: 5 },
  { name: 'Priya Sharma', text: 'World-class facilities and staff who truly care about your wellbeing. Best hospital experience ever.', rating: 5 },
];

const Home = () => {
  const [departments, setDepartments] = useState(MOCK_DEPTS);

  useEffect(() => {
    axios.get('/api/departments')
      .then(res => setDepartments(res.data.departments))
      .catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Your Health, Our <span>Priority</span></h1>
          <p>Experience world-class medical care with compassionate doctors, cutting-edge technology, and personalized treatment plans tailored just for you.</p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
              📅 Book Appointment
            </Link>
            <Link to="/doctors" className="btn btn-white" style={{ padding: '14px 32px', fontSize: '1rem' }}>
              👨‍⚕️ Find a Doctor
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stats-grid">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Expert Doctors</p>
          </div>
          <div className="stat-item">
            <h3>50K+</h3>
            <p>Happy Patients</p>
          </div>
          <div className="stat-item">
            <h3>25+</h3>
            <p>Departments</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Emergency Care</p>
          </div>
        </div>
      </div>

      {/* Departments */}
      <section className="section" style={{ background: '#f0f4f8' }}>
        <div className="container">
          <div className="section-header">
            <h2>Our Departments</h2>
            <p>Comprehensive medical care across all specialties with expert teams dedicated to your health.</p>
          </div>
          <div className="departments-grid">
            {departments.slice(0, 8).map(dept => (
              <div key={dept.id} className="dept-card">
                <div className="dept-icon">{dept.icon}</div>
                <h3>{dept.name}</h3>
                <p>{dept.description}</p>
                <div className="dept-count">👨‍⚕️ {dept.doctors} Specialists</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/departments" className="btn btn-primary">View All Departments</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <h2>Why Choose MedCarePlus?</h2>
            <p>We combine medical expertise with genuine care to deliver outcomes that matter.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 32 }}>
            {[
              { icon: '🏆', title: 'Award-Winning Care', desc: 'Recognized nationally for excellence in patient outcomes and medical innovation.' },
              { icon: '🔬', title: 'Advanced Technology', desc: 'State-of-the-art equipment and evidence-based treatment protocols.' },
              { icon: '💙', title: 'Patient-Centered', desc: 'Every decision starts and ends with your comfort, dignity, and wellbeing.' },
              { icon: '⚡', title: 'Fast & Efficient', desc: 'Minimal wait times, streamlined processes, and digital-first appointment management.' },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center', padding: 24 }}>
                <div style={{ fontSize: '3rem', marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)', marginBottom: 10 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)' }}>
        <div className="container">
          <div className="section-header">
            <h2 style={{ color: 'white' }}>Patient Stories</h2>
            <p style={{ color: 'rgba(255,255,255,0.75)' }}>Real experiences from patients who trusted us with their health.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 28 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: 16, padding: 32, color: 'white' }}>
                <div style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: 16 }}>{'★'.repeat(t.rating)}</div>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.7, marginBottom: 20, opacity: 0.9 }}>"{t.text}"</p>
                <div style={{ fontWeight: 600 }}>— {t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'white', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <h2 style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: 16 }}>Ready to Get Started?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>Book your appointment today and take the first step towards better health.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '14px 32px' }}>Create Account</Link>
            <a href="tel:1800633227" className="btn btn-outline" style={{ padding: '14px 32px' }}>📞 Call Us Now</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;

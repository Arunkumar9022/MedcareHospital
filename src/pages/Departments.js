import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Footer from '../components/Footer';

const MOCK_DEPTS = [
  { id: 1, name: 'Cardiology', icon: '❤️', description: 'Comprehensive heart and cardiovascular care including diagnosis, treatment, and prevention of heart diseases. Our cardiologists use the latest techniques including minimally invasive procedures.', doctors: 12, established: 2001 },
  { id: 2, name: 'Neurology', icon: '🧠', description: 'Expert diagnosis and treatment of disorders affecting the brain, spinal cord, and nervous system. We specialize in stroke, epilepsy, Parkinson\'s, and multiple sclerosis.', doctors: 8, established: 2003 },
  { id: 3, name: 'Orthopedics', icon: '🦴', description: 'Specialized care for bones, joints, muscles, ligaments, and tendons. From sports injuries to joint replacements, our team handles all musculoskeletal conditions.', doctors: 10, established: 2000 },
  { id: 4, name: 'Pediatrics', icon: '👶', description: 'Dedicated healthcare for infants, children, and adolescents. Our child-friendly environment and specialized doctors ensure your child receives the best care.', doctors: 15, established: 1999 },
  { id: 5, name: 'Oncology', icon: '🔬', description: 'Advanced cancer diagnosis and treatment using cutting-edge therapies including chemotherapy, immunotherapy, targeted therapy, and radiation.', doctors: 9, established: 2005 },
  { id: 6, name: 'Gynecology', icon: '🌸', description: 'Comprehensive women\'s health services covering reproductive health, prenatal care, high-risk pregnancies, and gynecological surgeries.', doctors: 11, established: 2001 },
  { id: 7, name: 'Dermatology', icon: '💊', description: 'Expert care for skin, hair, and nail conditions. We offer medical and cosmetic dermatology including treatment for acne, psoriasis, and skin cancer screening.', doctors: 7, established: 2004 },
  { id: 8, name: 'Emergency', icon: '🚨', description: '24/7 emergency medical services staffed by experienced emergency physicians ready to handle all critical and life-threatening situations.', doctors: 20, established: 1998 },
  { id: 9, name: 'Ophthalmology', icon: '👁️', description: 'Complete eye care from routine vision tests to complex eye surgeries including LASIK, cataract removal, and glaucoma treatment.', doctors: 6, established: 2002 },
  { id: 10, name: 'Psychiatry', icon: '🧘', description: 'Mental health services providing diagnosis, therapy, and medication management for depression, anxiety, bipolar disorder, and other conditions.', doctors: 8, established: 2006 },
  { id: 11, name: 'Urology', icon: '💧', description: 'Specialized treatment for urinary tract and male reproductive system disorders including kidney stones, prostate conditions, and bladder issues.', doctors: 7, established: 2003 },
  { id: 12, name: 'ENT', icon: '👂', description: 'Treatment of ear, nose, and throat disorders including hearing loss, sinus conditions, voice disorders, and head and neck surgeries.', doctors: 9, established: 2001 },
];

const Departments = () => {
  const [departments, setDepartments] = useState(MOCK_DEPTS);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    axios.get('/api/departments').then(res => {
      if (res.data.departments?.length > 0) setDepartments(res.data.departments);
    }).catch(() => {});
  }, []);

  return (
    <div>
      <div style={{ background: 'var(--primary)', padding: '60px 24px', color: 'white', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: 12 }}>Medical Departments</h1>
        <p style={{ opacity: 0.85 }}>Comprehensive care across {departments.length} specialized departments</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="departments-grid">
            {departments.map(dept => (
              <div key={dept.id} className="dept-card" onClick={() => setSelected(dept)}>
                <div className="dept-icon">{dept.icon}</div>
                <h3>{dept.name}</h3>
                <p>{dept.description?.substring(0, 80)}...</p>
                <div className="dept-count">👨‍⚕️ {dept.doctors} Specialists</div>
                <div style={{ marginTop: 12, color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>Learn more →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Department Detail Modal */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ background: 'white', borderRadius: 20, padding: 48, width: '100%', maxWidth: 560 }}>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ fontSize: '4rem', marginBottom: 12 }}>{selected.icon}</div>
              <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>{selected.name}</h2>
              <span style={{ background: 'var(--bg)', padding: '4px 14px', borderRadius: 20, fontSize: '0.82rem', color: 'var(--text-muted)' }}>Since {selected.established}</span>
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 24, textAlign: 'center' }}>{selected.description}</p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 24 }}>
              <div style={{ textAlign: 'center', background: 'var(--bg)', borderRadius: 12, padding: '16px 32px' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--primary)' }}>{selected.doctors}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Specialists</div>
              </div>
              <div style={{ textAlign: 'center', background: 'var(--bg)', borderRadius: 12, padding: '16px 32px' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--primary)' }}>24/7</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Availability</div>
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', padding: 14 }} onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Departments;

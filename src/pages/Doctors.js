import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

const MOCK_DOCTORS = [
  { _id: '1', user: { name: 'Dr. Arjun Sharma', gender: 'male' }, specialization: 'Cardiologist', department: 'Cardiology', experience: 15, rating: 4.9, totalReviews: 234, consultationFee: 500 },
  { _id: '2', user: { name: 'Dr. Priya Nair', gender: 'female' }, specialization: 'Neurologist', department: 'Neurology', experience: 12, rating: 4.8, totalReviews: 189, consultationFee: 600 },
  { _id: '3', user: { name: 'Dr. Ravi Kumar', gender: 'male' }, specialization: 'Orthopedic Surgeon', department: 'Orthopedics', experience: 18, rating: 4.7, totalReviews: 312, consultationFee: 700 },
  { _id: '4', user: { name: 'Dr. Meera Iyer', gender: 'female' }, specialization: 'Pediatrician', department: 'Pediatrics', experience: 10, rating: 4.9, totalReviews: 428, consultationFee: 400 },
  { _id: '5', user: { name: 'Dr. Suresh Babu', gender: 'male' }, specialization: 'Oncologist', department: 'Oncology', experience: 20, rating: 4.8, totalReviews: 156, consultationFee: 800 },
  { _id: '6', user: { name: 'Dr. Anita Raj', gender: 'female' }, specialization: 'Gynecologist', department: 'Gynecology', experience: 14, rating: 4.9, totalReviews: 387, consultationFee: 550 },
  { _id: '7', user: { name: 'Dr. Vijay Mohan', gender: 'male' }, specialization: 'Dermatologist', department: 'Dermatology', experience: 8, rating: 4.6, totalReviews: 203, consultationFee: 450 },
  { _id: '8', user: { name: 'Dr. Kavitha S.', gender: 'female' }, specialization: 'Emergency Physician', department: 'Emergency', experience: 11, rating: 4.8, totalReviews: 521, consultationFee: 350 },
];

const DEPARTMENTS = ['All', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Oncology', 'Gynecology', 'Dermatology', 'Emergency'];

const DoctorCard = ({ doctor, onBook }) => {
  const avatar = doctor.user?.gender === 'female' ? '👩‍⚕️' : '👨‍⚕️';
  return (
    <div className="doctor-card">
      <div className="doctor-avatar">{avatar}</div>
      <div className="doctor-info">
        <h3>{doctor.user?.name}</h3>
        <div className="doctor-specialty">{doctor.specialization}</div>
        <div className="doctor-dept">🏥 {doctor.department}</div>
        <div className="doctor-meta">
          <span>💼 {doctor.experience} yrs exp</span>
          <span className="doctor-rating"><span className="stars">★</span> {doctor.rating} ({doctor.totalReviews})</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
          <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.05rem' }}>₹{doctor.consultationFee}</span>
          <button className="btn btn-primary btn-sm" onClick={() => onBook(doctor)}>Book Now</button>
        </div>
      </div>
    </div>
  );
};

const Doctors = () => {
  const [doctors, setDoctors] = useState(MOCK_DOCTORS);
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');
  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [appt, setAppt] = useState({ date: '', time: '', reason: '' });
  const [apptMsg, setApptMsg] = useState('');
  const { user, API } = useAuth();

  useEffect(() => {
    API.get('/doctors').then(res => {
      if (res.data.doctors?.length > 0) setDoctors(res.data.doctors);
    }).catch(() => {});
  }, []);

  const filtered = doctors.filter(d => {
    const matchesDept = dept === 'All' || d.department === dept;
    const matchesSearch = !search || d.user?.name?.toLowerCase().includes(search.toLowerCase()) || d.specialization?.toLowerCase().includes(search.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) { setApptMsg('Please login to book an appointment'); return; }
    try {
      await API.post('/appointments', { doctor: bookingDoctor._id, appointmentDate: appt.date, timeSlot: appt.time, reason: appt.reason, fee: bookingDoctor.consultationFee });
      setApptMsg('✅ Appointment booked successfully!');
      setTimeout(() => { setBookingDoctor(null); setApptMsg(''); setAppt({ date: '', time: '', reason: '' }); }, 2000);
    } catch {
      setApptMsg('❌ Booking failed. Please login and try again.');
    }
  };

  return (
    <div>
      <div style={{ background: 'var(--primary)', padding: '60px 24px', color: 'white', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: 12 }}>Our Expert Doctors</h1>
        <p style={{ opacity: 0.85 }}>Find and book appointments with our world-class medical specialists</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="search-bar">
            <input
              placeholder="🔍 Search by name or specialty..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select value={dept} onChange={e => setDept(e.target.value)}>
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>{filtered.length} doctor{filtered.length !== 1 ? 's' : ''} found</p>

          <div className="doctors-grid">
            {filtered.map(d => <DoctorCard key={d._id} doctor={d} onBook={setBookingDoctor} />)}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 80, color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '4rem' }}>🔍</div>
              <p style={{ marginTop: 16 }}>No doctors found matching your search</p>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      {bookingDoctor && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ background: 'white', borderRadius: 16, padding: 40, width: '100%', maxWidth: 480 }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: 4 }}>Book Appointment</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>with {bookingDoctor.user?.name}</p>

            {apptMsg && <div className={`alert ${apptMsg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{apptMsg}</div>}

            <form onSubmit={handleBook}>
              <div className="form-group">
                <label>Date</label>
                <input type="date" value={appt.date} onChange={e => setAppt({ ...appt, date: e.target.value })} required min={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="form-group">
                <label>Time Slot</label>
                <select value={appt.time} onChange={e => setAppt({ ...appt, time: e.target.value })} required>
                  <option value="">Select a time</option>
                  {['9:00 AM','10:00 AM','11:00 AM','12:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Reason for Visit</label>
                <textarea rows={3} placeholder="Briefly describe your symptoms or reason" value={appt.reason} onChange={e => setAppt({ ...appt, reason: e.target.value })} required style={{ resize: 'vertical' }} />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Confirm Booking</button>
                <button type="button" className="btn btn-outline" onClick={() => setBookingDoctor(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Doctors;

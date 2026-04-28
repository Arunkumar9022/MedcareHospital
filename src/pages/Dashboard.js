import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MOCK_APPTS = [
  { _id: '1', doctor: { user: { name: 'Dr. Arjun Sharma' }, specialization: 'Cardiologist' }, appointmentDate: '2025-01-20', timeSlot: '10:00 AM', status: 'confirmed', reason: 'Chest checkup' },
  { _id: '2', doctor: { user: { name: 'Dr. Priya Nair' }, specialization: 'Neurologist' }, appointmentDate: '2025-01-22', timeSlot: '2:00 PM', status: 'pending', reason: 'Headache consultation' },
  { _id: '3', doctor: { user: { name: 'Dr. Meera Iyer' }, specialization: 'Pediatrician' }, appointmentDate: '2025-01-10', timeSlot: '11:00 AM', status: 'completed', reason: 'Routine checkup' },
];

const Sidebar = ({ user, active, setActive, logout }) => (
  <div className="sidebar">
    <div className="sidebar-user">
      <div className="sidebar-avatar">{user?.name?.[0]?.toUpperCase() || '👤'}</div>
      <h4>{user?.name}</h4>
      <span>{user?.role}</span>
    </div>
    <nav className="sidebar-nav">
      {[
        { id: 'overview', icon: '📊', label: 'Overview' },
        { id: 'appointments', icon: '📅', label: 'My Appointments' },
        { id: 'doctors', icon: '👨‍⚕️', label: 'Find Doctors' },
        { id: 'profile', icon: '👤', label: 'My Profile' },
      ].map(item => (
        <a
          key={item.id}
          href="#"
          className={active === item.id ? 'active' : ''}
          onClick={e => { e.preventDefault(); setActive(item.id); }}
        >
          {item.icon} {item.label}
        </a>
      ))}
      <a href="#" onClick={e => { e.preventDefault(); logout(); }} style={{ color: 'rgba(255,100,100,0.8)' }}>
        🚪 Logout
      </a>
    </nav>
  </div>
);

const Overview = ({ user, appointments, setActive }) => (
  <div>
    <div className="dashboard-header">
      <h2>Welcome back, {user?.name?.split(' ')[0]}! 👋</h2>
      <p>Here's a summary of your health dashboard</p>
    </div>
    <div className="metrics-grid">
      <div className="metric-card">
        <div className="metric-icon">📅</div>
        <h4>Total Appointments</h4>
        <div className="value">{appointments.length}</div>
      </div>
      <div className="metric-card">
        <div className="metric-icon">✅</div>
        <h4>Upcoming</h4>
        <div className="value">{appointments.filter(a => a.status === 'confirmed' || a.status === 'pending').length}</div>
      </div>
      <div className="metric-card">
        <div className="metric-icon">🏥</div>
        <h4>Completed</h4>
        <div className="value">{appointments.filter(a => a.status === 'completed').length}</div>
      </div>
      <div className="metric-card">
        <div className="metric-icon">❌</div>
        <h4>Cancelled</h4>
        <div className="value">{appointments.filter(a => a.status === 'cancelled').length}</div>
      </div>
    </div>

    <h3 style={{ color: 'var(--primary)', marginBottom: 20, fontFamily: 'var(--font-display)' }}>Recent Appointments</h3>
    {appointments.slice(0, 3).map(appt => (
      <AppointmentCard key={appt._id} appt={appt} />
    ))}
    <div style={{ marginTop: 20 }}>
      <button className="btn btn-primary" onClick={() => setActive('appointments')}>View All Appointments</button>
    </div>
  </div>
);

const AppointmentCard = ({ appt, onCancel }) => (
  <div className="appt-card">
    <div>
      <div className="metric-icon" style={{ fontSize: '2rem', marginBottom: 4 }}>👨‍⚕️</div>
    </div>
    <div className="appt-info" style={{ flex: 1 }}>
      <h4>{appt.doctor?.user?.name || 'Doctor'}</h4>
      <p>{appt.doctor?.specialization} • {appt.reason}</p>
      <p style={{ marginTop: 4 }}>📅 {new Date(appt.appointmentDate).toLocaleDateString('en-IN', { dateStyle: 'long' })} at {appt.timeSlot}</p>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
      <span className={`badge badge-${appt.status}`}>{appt.status}</span>
      {onCancel && (appt.status === 'pending' || appt.status === 'confirmed') && (
        <button className="btn btn-danger btn-sm" onClick={() => onCancel(appt._id)}>Cancel</button>
      )}
    </div>
  </div>
);

const Profile = ({ user, API }) => {
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '', gender: user?.gender || '' });
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put('/auth/profile', form);
      setMsg('✅ Profile updated successfully!');
    } catch {
      setMsg('❌ Update failed. Please try again.');
    }
  };

  return (
    <div>
      <div className="dashboard-header">
        <h2>My Profile</h2>
        <p>Manage your personal information</p>
      </div>
      <div style={{ background: 'white', borderRadius: 16, padding: 40, maxWidth: 560, boxShadow: 'var(--shadow)' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', margin: '0 auto 12px' }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <h3 style={{ color: 'var(--primary)' }}>{user?.name}</h3>
          <span className="badge badge-confirmed">{user?.role}</span>
        </div>

        {msg && <div className={`alert ${msg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input value={user?.email} disabled style={{ opacity: 0.6 }} />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Gender</label>
            <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Address</label>
            <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Your address" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 14 }}>Save Changes</button>
        </form>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user, logout, API } = useAuth();
  const [active, setActive] = useState('overview');
  const [appointments, setAppointments] = useState(MOCK_APPTS);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    API.get('/appointments')
      .then(res => { if (res.data.appointments?.length > 0) setAppointments(res.data.appointments); })
      .catch(() => {});
  }, [user]);

  const cancelAppt = async (id) => {
    try {
      await API.delete(`/appointments/${id}`);
      setAppointments(prev => prev.map(a => a._id === id ? { ...a, status: 'cancelled' } : a));
    } catch { alert('Could not cancel appointment'); }
  };

  if (!user) return null;

  return (
    <div className="dashboard">
      <Sidebar user={user} active={active} setActive={setActive} logout={() => { logout(); navigate('/'); }} />
      <div className="dashboard-content">
        {active === 'overview' && <Overview user={user} appointments={appointments} setActive={setActive} />}

        {active === 'appointments' && (
          <div>
            <div className="dashboard-header">
              <h2>My Appointments</h2>
              <p>Manage and track all your medical appointments</p>
            </div>
            <div style={{ marginBottom: 24 }}>
              <Link to="/doctors" className="btn btn-primary">+ Book New Appointment</Link>
            </div>
            {appointments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 80, color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '4rem' }}>📅</div>
                <p style={{ marginTop: 16 }}>No appointments yet</p>
                <Link to="/doctors" className="btn btn-primary" style={{ marginTop: 20 }}>Find a Doctor</Link>
              </div>
            ) : (
              appointments.map(appt => <AppointmentCard key={appt._id} appt={appt} onCancel={cancelAppt} />)
            )}
          </div>
        )}

        {active === 'doctors' && (
          <div>
            <div className="dashboard-header">
              <h2>Find Doctors</h2>
              <p>Search and book appointments with our specialists</p>
            </div>
            <Link to="/doctors" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>Browse All Doctors →</Link>
          </div>
        )}

        {active === 'profile' && <Profile user={user} API={API} />}
      </div>
    </div>
  );
};

export default Dashboard;

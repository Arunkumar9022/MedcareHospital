import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Doctors from './pages/Doctors';
import Departments from './pages/Departments';
import Dashboard from './pages/Dashboard';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={
            <div style={{ textAlign: 'center', padding: '100px 24px' }}>
              <div style={{ fontSize: '5rem' }}>🏥</div>
              <h2 style={{ color: 'var(--primary)', marginTop: 20 }}>Page Not Found</h2>
              <p style={{ color: 'var(--text-muted)', marginTop: 10 }}>This page doesn't exist</p>
              <a href="/" className="btn btn-primary" style={{ marginTop: 24, display: 'inline-block' }}>Go Home</a>
            </div>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

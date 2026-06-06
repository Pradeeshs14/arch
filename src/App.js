import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import { BookingProvider } from './context/BookingContext';

function App() {
  return (
    <BookingProvider>
      <Router>
        <header style={{ background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(8px)', position: 'sticky', top: 0, zIndex: 1000, padding: '1.25rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', letterSpacing: '-0.02em', background: 'linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: '800' }}>
            FlexiSpace
          </h2>
          <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <Link to="/" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '600', transition: 'color 0.2s' }}>Home</Link>
            <Link to="/about" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '600', transition: 'color 0.2s' }}>About</Link>
            <Link to="/services" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '600', transition: 'color 0.2s' }}>Services</Link>
            <Link to="/contact" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '600', transition: 'color 0.2s' }}>Contact</Link>
            <Link to="/profile" style={{ color: 'white', textDecoration: 'none', fontWeight: '700', background: '#2563eb', padding: '0.5rem 1.25rem', borderRadius: '0.5rem', boxShadow: '0 4px 12px rgba(37,99,235,0.2)' }}>Dashboard</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services/*" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

        <footer style={{ background: '#0f172a', color: '#64748b', padding: '2rem', textAlign: 'center', borderTop: '1px solid #1e293b' }}>
          <p style={{ margin: 0, fontSize: '0.95rem' }}>© 2026 FlexiSpace Inc. Advanced Frontend Architecture Training Capstone Submission.</p>
        </footer>
      </Router>
    </BookingProvider>
  );
}

export default App;
import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Sparkles, FileText } from 'lucide-react';
import { ResumeProvider } from './utils/ResumeContext';
import LandingPage from './pages/LandingPage';
import BuilderPage from './pages/BuilderPage';
import './styles/global.css';

function Navbar() {
  const location = useLocation();
  const isBuilder = location.pathname === '/builder';
  return (
    <nav style={{ height: 64, background: 'rgba(10,10,15,0.95)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(10px)' }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, background: 'linear-gradient(135deg, #7c5cfc, #fc5c7d)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <FileText size={16} color="#fff" />
        </div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--text)', letterSpacing: '-0.5px' }}>
          ResumeAI
        </span>
      </Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
          <Sparkles size={12} color="#7c5cfc" />
          <span>Gemini AI</span>
        </div>
        {!isBuilder && (
          <Link to="/builder">
            <button className="btn-primary" style={{ padding: '8px 20px', fontSize: 13 }}>
              Start Building →
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ResumeProvider>
        <Toaster position="top-right" toastOptions={{ style: { background: '#1a1a26', color: '#f0f0f8', border: '1px solid #2a2a3d', fontSize: 13 }, success: { iconTheme: { primary: '#5cf0d4', secondary: '#1a1a26' } }, error: { iconTheme: { primary: '#fc5c7d', secondary: '#1a1a26' } } }} />
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/builder" element={<BuilderPage />} />
        </Routes>
      </ResumeProvider>
    </BrowserRouter>
  );
}

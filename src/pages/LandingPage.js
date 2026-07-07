import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Target, Zap, FileText, Star, Wand2, ArrowRight } from 'lucide-react';

const features = [
  { icon: <Sparkles size={22} />, title: 'AI Content Generation', desc: 'Gemini AI writes powerful bullet points, summaries, and project descriptions tailored to your role.' },
  { icon: <Target size={22} />, title: 'ATS Score Analyzer', desc: 'Paste any job description and instantly see your compatibility score with keyword insights.' },
  { icon: <Wand2 size={22} />, title: 'Smart Template Recommender', desc: 'AI analyzes your profile and recommends the best resume template for your industry.' },
  { icon: <Zap size={22} />, title: 'AI Skill Suggestions', desc: 'Discover high-demand skills you\'re missing for your target role based on 2024 job market data.' },
  { icon: <FileText size={22} />, title: '5 Professional Templates', desc: 'Modern, Classic, Creative, Minimal, and Executive layouts — all print-ready.' },
  { icon: <Star size={22} />, title: 'Job Tailoring Tips', desc: 'Get AI advice on customizing your resume for specific job postings to maximize interviews.' },
];

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '90px 24px 60px', maxWidth: 800, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(124,92,252,0.12)', border: '1px solid rgba(124,92,252,0.3)', borderRadius: 20, padding: '6px 18px', marginBottom: 36 }}>
          <Sparkles size={14} color="#a78bfa" />
          <span style={{ fontSize: 13, color: '#a78bfa', fontWeight: 600, letterSpacing: '0.5px' }}>Powered by Google Gemini AI · 100% Free</span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px,7vw,80px)', fontWeight: 800, lineHeight: 1.05, marginBottom: 28, letterSpacing: '-2px' }}>
          Build a Resume That<br />
          <span style={{ background: 'linear-gradient(135deg, #7c5cfc 0%, #fc5c7d 50%, #5cf0d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Gets You Hired
          </span>
        </h1>
        <p style={{ fontSize: 18, color: 'var(--text-muted)', maxWidth: 580, margin: '0 auto 44px', lineHeight: 1.75 }}>
          AI-powered resume builder with real-time previews, ATS scoring, and smart template recommendations — all in one place.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => navigate('/builder')}
            style={{ fontSize: 16, padding: '15px 36px', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
            Start Building Free <ArrowRight size={18} />
          </button>
          <button className="btn-ghost" onClick={() => navigate('/builder')}
            style={{ fontSize: 16, padding: '15px 28px' }}>
            View Templates
          </button>
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 16, opacity: 0.7 }}>No sign-up required · Export to PDF instantly</p>
      </div>

      {/* Features */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 80px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', textAlign: 'center', fontSize: 28, fontWeight: 700, marginBottom: 40 }}>
          Everything You Need to Land the Job
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{ cursor: 'default' }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: 'linear-gradient(135deg, rgba(124,92,252,0.2), rgba(252,92,125,0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a78bfa', marginBottom: 14 }}>
                {f.icon}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.7 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', padding: '60px 24px', background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 16 }}>Ready to build your resume?</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: 15 }}>Get started in seconds. No account needed.</p>
        <button className="btn-primary" onClick={() => navigate('/builder')} style={{ fontSize: 16, padding: '14px 36px', borderRadius: 10 }}>
          Build My Resume →
        </button>
      </div>
    </div>
  );
}

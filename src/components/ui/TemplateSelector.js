import React, { useState } from 'react';
import { Sparkles, Loader, CheckCircle } from 'lucide-react';
import { useResume } from '../../utils/ResumeContext';
import { recommendTemplate } from '../../utils/gemini';
import toast from 'react-hot-toast';

const TEMPLATES = [
  { name: 'Modern', desc: 'Two-column layout. Great for tech & creative roles.', icon: '⚡' },
  { name: 'Classic', desc: 'Traditional single-column. Works for any industry.', icon: '📋' },
  { name: 'Minimal', desc: 'Clean timeline layout. Perfect for designers.', icon: '✦' },
  { name: 'Creative', desc: 'Dark sidebar with accents. Stands out visually.', icon: '🎨' },
  { name: 'Executive', desc: 'Premium gold accents. Best for senior roles.', icon: '👔' },
];
const COLORS = [
  { name: 'violet', label: 'Violet', hex: '#7c3aed' },
  { name: 'blue', label: 'Blue', hex: '#1d4ed8' },
  { name: 'green', label: 'Green', hex: '#065f46' },
  { name: 'red', label: 'Red', hex: '#be123c' },
  { name: 'gray', label: 'Slate', hex: '#374151' },
];

export default function TemplateSelector() {
  const { resume, updateResume } = useResume();
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const handleRecommend = async () => {
    if (!resume.jobTitle) return toast.error('Enter a job title first');
    setLoading(true);
    try {
      const rec = await recommendTemplate(resume);
      setRecommendation(rec);
      updateResume('template', rec.recommended);
      toast.success(`AI recommends: ${rec.recommended} template!`);
    } catch (e) { toast.error(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Choose Template</div>
        <button className="btn-primary" onClick={handleRecommend} disabled={loading}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 16px', fontSize: 13 }}>
          {loading ? <Loader size={14} className="spinner" /> : <Sparkles size={14} />}
          {loading ? 'Analyzing...' : 'AI Recommend'}
        </button>
      </div>

      {recommendation && (
        <div style={{ background: 'rgba(124,92,252,0.08)', border: '1px solid rgba(124,92,252,0.25)', borderRadius: 10, padding: 16, marginBottom: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4, color: '#c4b5fd' }}>
            <Sparkles size={12} style={{ display: 'inline', marginRight: 6 }} />
            AI Recommendation: <strong>{recommendation.recommended}</strong>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, lineHeight: 1.6 }}>{recommendation.reason}</p>
          {recommendation.tips?.length > 0 && (
            <ul style={{ paddingLeft: 16 }}>
              {recommendation.tips.map((tip, i) => <li key={i} style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 2 }}>{tip}</li>)}
            </ul>
          )}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
        {TEMPLATES.map(t => (
          <div key={t.name} onClick={() => updateResume('template', t.name)}
            style={{ cursor: 'pointer', border: `2px solid ${resume.template === t.name ? 'var(--accent)' : 'var(--border)'}`, borderRadius: 10, padding: 16, background: resume.template === t.name ? 'rgba(124,92,252,0.08)' : 'var(--surface)', transition: 'all 0.2s', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ fontSize: 22, flexShrink: 0 }}>{t.icon}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                {t.name}
                {resume.template === t.name && <CheckCircle size={14} color="var(--accent)" />}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2, lineHeight: 1.5 }}>{t.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="section-title" style={{ fontSize: 16 }}>Color Scheme</div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {COLORS.map(c => (
          <div key={c.name} onClick={() => updateResume('colorScheme', c.name)}
            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: c.hex, border: `3px solid ${resume.colorScheme === c.name ? '#fff' : 'transparent'}`, boxShadow: resume.colorScheme === c.name ? `0 0 0 2px ${c.hex}` : 'none', transition: 'all 0.2s' }} />
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

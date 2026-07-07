import React, { useState } from 'react';
import { Wand2, Loader } from 'lucide-react';
import { useResume } from '../../utils/ResumeContext';
import { tailorResume } from '../../utils/gemini';
import toast from 'react-hot-toast';

export default function TailorResume() {
  const { resume } = useResume();
  const [jobDesc, setJobDesc] = useState('');
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleTailor = async () => {
    if (!jobDesc.trim()) return toast.error('Paste a job description');
    setLoading(true);
    try {
      const result = await tailorResume(resume, jobDesc);
      setTips(Array.isArray(result) ? result : [result]);
      toast.success('Tailoring tips ready!');
    } catch (e) { toast.error(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Tailor for Job</div>
        <span className="ai-badge">Advanced</span>
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.6 }}>
        Get AI-powered tips on how to customize your resume specifically for a target job posting.
      </p>
      <div className="form-group">
        <label>Target Job Description</label>
        <textarea rows={6} value={jobDesc} onChange={e => setJobDesc(e.target.value)} placeholder="Paste the full job description here..." />
      </div>
      <button className="btn-primary" onClick={handleTailor} disabled={loading}
        style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
        {loading ? <Loader size={15} className="spinner" /> : <Wand2 size={15} />}
        {loading ? 'Generating tips...' : 'Get Tailoring Tips'}
      </button>
      {tips.length > 0 && (
        <div className="animate-in">
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Personalized Recommendations:</div>
          {tips.map((tip, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, padding: '10px 14px', background: 'rgba(124,92,252,0.06)', borderLeft: '3px solid var(--accent)', borderRadius: '0 8px 8px 0' }}>
              <span style={{ background: 'var(--accent)', color: '#fff', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i+1}</span>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>{tip}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

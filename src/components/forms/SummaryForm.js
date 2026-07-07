import React, { useState } from 'react';
import { Sparkles, Loader } from 'lucide-react';
import { useResume } from '../../utils/ResumeContext';
import { generateSummary } from '../../utils/gemini';
import toast from 'react-hot-toast';

export default function SummaryForm() {
  const { resume, updateResume } = useResume();
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!resume.jobTitle) return toast.error('Please enter your target job title first');
    setLoading(true);
    try {
      const summary = await generateSummary(resume);
      updateResume('summary', summary.trim());
      toast.success('Professional summary generated!');
    } catch (e) { toast.error(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Professional Summary</div>
        <button className="btn-primary" onClick={handleGenerate} disabled={loading}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', fontSize: 13 }}>
          {loading ? <Loader size={14} className="spinner" /> : <Sparkles size={14} />}
          {loading ? 'Generating...' : 'AI Write Summary'}
        </button>
      </div>
      <div className="form-group">
        <textarea rows={5} value={resume.summary}
          onChange={e => updateResume('summary', e.target.value)}
          placeholder="Write a 2-3 sentence professional summary, or click 'AI Write Summary' to generate one automatically..." />
      </div>
      <div style={{ background: 'rgba(92,240,212,0.05)', border: '1px solid rgba(92,240,212,0.2)', borderRadius: 8, padding: 12 }}>
        <p style={{ fontSize: 12, color: 'var(--accent3)', lineHeight: 1.6 }}>
          💡 <strong>Tip:</strong> A great summary highlights your years of experience, top 2 skills, and biggest career achievement — all in 3 sentences.
        </p>
      </div>
    </div>
  );
}

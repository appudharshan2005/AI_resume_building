import React, { useState } from 'react';
import { Target, Loader, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useResume } from '../../utils/ResumeContext';
import { analyzeATS } from '../../utils/gemini';
import toast from 'react-hot-toast';

function resumeToText(resume) {
  const lines = [];
  const p = resume.personal || {};
  if (p.name) lines.push(p.name);
  if (resume.jobTitle) lines.push(resume.jobTitle);
  if (resume.summary) lines.push(resume.summary);
  resume.skills?.forEach(s => lines.push(s));
  resume.experience?.forEach(exp => {
    lines.push(`${exp.position} ${exp.company}`);
    exp.bullets?.forEach(b => lines.push(b));
  });
  resume.education?.forEach(edu => lines.push(`${edu.degree} ${edu.field} ${edu.school}`));
  resume.certifications?.forEach(c => lines.push(`${c.name} ${c.issuer}`));
  return lines.join(' ');
}

export default function ATSAnalyzer() {
  const { resume } = useResume();
  const [jobDesc, setJobDesc] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!jobDesc.trim()) return toast.error('Paste a job description to analyze against');
    setLoading(true);
    try {
      const text = resumeToText(resume);
      const analysis = await analyzeATS(text, jobDesc);
      setResult(analysis);
    } catch (e) { toast.error(e.message); }
    finally { setLoading(false); }
  };

  const scoreColor = score => score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>ATS Score Analyzer</div>
        <span className="ai-badge">Advanced</span>
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.6 }}>
        Paste a job description below to see how well your resume matches and get AI-powered improvement suggestions.
      </p>
      <div className="form-group">
        <label>Job Description *</label>
        <textarea rows={6} value={jobDesc} onChange={e => setJobDesc(e.target.value)}
          placeholder="Paste the full job description here..." />
      </div>
      <button className="btn-primary" onClick={handleAnalyze} disabled={loading}
        style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
        {loading ? <Loader size={15} className="spinner" /> : <Target size={15} />}
        {loading ? 'Analyzing with AI...' : 'Analyze ATS Score'}
      </button>

      {result && (
        <div className="animate-in">
          <div style={{ display: 'flex', gap: 16, marginBottom: 20, alignItems: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: `conic-gradient(${scoreColor(result.score)} ${result.score * 3.6}deg, var(--border) 0)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <span style={{ fontSize: 20, fontWeight: 700, color: scoreColor(result.score), fontFamily: 'var(--font-display)' }}>{result.score}</span>
                <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>/ 100</span>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: scoreColor(result.score) }}>{result.verdict}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>ATS Compatibility Score</div>
              {result.strengthAreas?.length > 0 && (
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Strengths: {result.strengthAreas.join(', ')}</div>
              )}
            </div>
          </div>

          {result.suggestions?.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <AlertCircle size={14} color="#f59e0b" /> Improvement Suggestions
              </div>
              {result.suggestions.map((s, i) => (
                <div key={i} style={{ fontSize: 12.5, color: 'var(--text-muted)', padding: '6px 10px', background: 'rgba(245,158,11,0.08)', borderRadius: 6, marginBottom: 6, lineHeight: 1.5 }}>
                  {i+1}. {s}
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {result.missingKeywords?.length > 0 && (
              <div>
                <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <XCircle size={13} color="#ef4444" /> Missing Keywords
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {result.missingKeywords.map(k => (
                    <span key={k} style={{ fontSize: 11, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 12, padding: '3px 8px', color: '#fca5a5' }}>{k}</span>
                  ))}
                </div>
              </div>
            )}
            {result.presentKeywords?.length > 0 && (
              <div>
                <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle size={13} color="#10b981" /> Present Keywords
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {result.presentKeywords.map(k => (
                    <span key={k} style={{ fontSize: 11, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 12, padding: '3px 8px', color: '#6ee7b7' }}>{k}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

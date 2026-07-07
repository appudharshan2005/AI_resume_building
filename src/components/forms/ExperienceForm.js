import React, { useState } from 'react';
import { Plus, Trash2, Sparkles, Loader, ChevronDown, ChevronUp } from 'lucide-react';
import { useResume } from '../../utils/ResumeContext';
import { enhanceBullet } from '../../utils/gemini';
import toast from 'react-hot-toast';

export default function ExperienceForm() {
  const { resume, updateResume } = useResume();
  const experiences = resume.experience || [];
  const [enhancing, setEnhancing] = useState({});
  const [collapsed, setCollapsed] = useState({});

  const addExp = () => {
    const newExp = { id: Date.now(), company: '', position: '', location: '', startDate: '', endDate: '', current: false, bullets: [''] };
    updateResume('experience', [...experiences, newExp]);
  };

  const removeExp = idx => updateResume('experience', experiences.filter((_, i) => i !== idx));

  const update = (idx, field, val) => {
    const updated = experiences.map((e, i) => i === idx ? { ...e, [field]: val } : e);
    updateResume('experience', updated);
  };

  const updateBullet = (expIdx, bIdx, val) => {
    const updated = experiences.map((e, i) => {
      if (i !== expIdx) return e;
      const bullets = [...e.bullets]; bullets[bIdx] = val; return { ...e, bullets };
    });
    updateResume('experience', updated);
  };

  const addBullet = expIdx => {
    const updated = experiences.map((e, i) => i === expIdx ? { ...e, bullets: [...e.bullets, ''] } : e);
    updateResume('experience', updated);
  };

  const removeBullet = (expIdx, bIdx) => {
    const updated = experiences.map((e, i) => {
      if (i !== expIdx) return e;
      return { ...e, bullets: e.bullets.filter((_, bi) => bi !== bIdx) };
    });
    updateResume('experience', updated);
  };

  const handleEnhance = async (expIdx, bIdx) => {
    const bullet = experiences[expIdx].bullets[bIdx];
    const pos = experiences[expIdx].position;
    if (!bullet.trim()) return toast.error('Write a bullet point first');
    const key = `${expIdx}-${bIdx}`;
    setEnhancing(p => ({ ...p, [key]: true }));
    try {
      const enhanced = await enhanceBullet(bullet, pos || 'Professional');
      updateBullet(expIdx, bIdx, enhanced.trim());
      toast.success('✨ Bullet enhanced!');
    } catch (e) { toast.error(e.message); }
    finally { setEnhancing(p => ({ ...p, [key]: false })); }
  };

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Work Experience</div>
        <button className="btn-primary" onClick={addExp} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', fontSize: 13 }}>
          <Plus size={14} /> Add Position
        </button>
      </div>

      {experiences.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 20px', border: '1px dashed var(--border)', borderRadius: 'var(--radius)', fontSize: 14 }}>
          No work experience added yet.<br />
          <span style={{ fontSize: 12 }}>Click "Add Position" to get started.</span>
        </div>
      )}

      {experiences.map((exp, idx) => (
        <div key={exp.id} className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: collapsed[idx] ? 0 : 16 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>
              {exp.position || 'New Position'}{exp.company ? ` @ ${exp.company}` : ''}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-ghost" onClick={() => setCollapsed(p => ({ ...p, [idx]: !p[idx] }))}
                style={{ padding: '5px 10px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                {collapsed[idx] ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
              </button>
              <button className="btn-danger" onClick={() => removeExp(idx)}><Trash2 size={12} /> Remove</button>
            </div>
          </div>

          {!collapsed[idx] && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                <div className="form-group"><label>Company Name *</label><input value={exp.company} onChange={e => update(idx, 'company', e.target.value)} placeholder="Google, Amazon, etc." /></div>
                <div className="form-group"><label>Job Title / Position *</label><input value={exp.position} onChange={e => update(idx, 'position', e.target.value)} placeholder="Software Engineer" /></div>
                <div className="form-group"><label>Location</label><input value={exp.location || ''} onChange={e => update(idx, 'location', e.target.value)} placeholder="San Francisco, CA (or Remote)" /></div>
                <div></div>
                <div className="form-group"><label>Start Date</label><input type="month" value={exp.startDate} onChange={e => update(idx, 'startDate', e.target.value)} /></div>
                <div className="form-group">
                  <label>End Date</label>
                  <input type="month" value={exp.endDate} disabled={exp.current} onChange={e => update(idx, 'endDate', e.target.value)} />
                  <label style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', color: 'var(--text)' }}>
                    <input type="checkbox" checked={exp.current} onChange={e => update(idx, 'current', e.target.checked)} style={{ width: 'auto', margin: 0 }} />
                    <span style={{ fontSize: 13 }}>Currently working here</span>
                  </label>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <label style={{ margin: 0 }}>Achievements & Responsibilities</label>
                  <span className="ai-badge">AI Enhanced</span>
                </div>
                {exp.bullets.map((b, bIdx) => {
                  const key = `${idx}-${bIdx}`;
                  return (
                    <div key={bIdx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                      <textarea rows={2} value={b} onChange={e => updateBullet(idx, bIdx, e.target.value)}
                        placeholder="e.g. Led development of a feature that increased user retention by 25%..." style={{ minHeight: 56 }} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flexShrink: 0 }}>
                        <button title="Enhance with AI" onClick={() => handleEnhance(idx, bIdx)}
                          style={{ background: 'rgba(124,92,252,0.15)', border: '1px solid rgba(124,92,252,0.4)', borderRadius: 6, padding: '6px 8px', color: 'var(--accent)' }}>
                          {enhancing[key] ? <Loader size={13} className="spinner" /> : <Sparkles size={13} />}
                        </button>
                        {exp.bullets.length > 1 && (
                          <button onClick={() => removeBullet(idx, bIdx)}
                            style={{ background: 'rgba(252,92,125,0.1)', border: '1px solid rgba(252,92,125,0.3)', borderRadius: 6, padding: '6px 8px', color: 'var(--accent2)' }}>
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
                <button className="btn-ghost" onClick={() => addBullet(idx)} style={{ fontSize: 12, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Plus size={12} /> Add bullet point
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

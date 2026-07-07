import React, { useState } from 'react';
import { Plus, X, Sparkles, Loader } from 'lucide-react';
import { useResume } from '../../utils/ResumeContext';
import { suggestSkills } from '../../utils/gemini';
import toast from 'react-hot-toast';

export default function SkillsForm() {
  const { resume, updateResume } = useResume();
  const skills = resume.skills || [];
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const addSkill = (skill) => {
    const s = skill.trim();
    if (!s || skills.includes(s)) return;
    updateResume('skills', [...skills, s]);
    setInput('');
  };

  const removeSkill = (skill) => updateResume('skills', skills.filter(s => s !== skill));

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addSkill(input); }
  };

  const handleSuggest = async () => {
    if (!resume.jobTitle) return toast.error('Enter your target job title first');
    setLoading(true);
    try {
      const suggested = await suggestSkills(resume.jobTitle, skills);
      setSuggestions(suggested);
      toast.success('Skills suggested!');
    } catch (e) { toast.error(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Skills</div>
        <button className="btn-primary" onClick={handleSuggest} disabled={loading}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 16px', fontSize: 13 }}>
          {loading ? <Loader size={14} className="spinner" /> : <Sparkles size={14} />}
          {loading ? 'Analyzing...' : 'AI Suggest Skills'}
        </button>
      </div>

      <div className="form-group">
        <label>Add Skills (press Enter or comma to add)</label>
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown}
            placeholder="e.g. React, Python, Project Management..." />
          <button className="btn-primary" onClick={() => addSkill(input)} style={{ padding: '10px 16px', whiteSpace: 'nowrap', flexShrink: 0 }}>
            <Plus size={16} />
          </button>
        </div>
      </div>

      {skills.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {skills.map(skill => (
            <div key={skill} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(124,92,252,0.1)', border: '1px solid rgba(124,92,252,0.3)', borderRadius: 20, padding: '6px 12px', fontSize: 13, color: '#c4b5fd' }}>
              {skill}
              <button onClick={() => removeSkill(skill)} style={{ background: 'none', color: '#c4b5fd', display: 'flex', padding: 2, borderRadius: '50%' }}>
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {suggestions.length > 0 && (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: 'var(--text-muted)' }}>
            <Sparkles size={12} style={{ display: 'inline', marginRight: 6 }} />AI Suggestions — click to add:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {suggestions.map(s => (
              <button key={s} onClick={() => { addSkill(s); setSuggestions(prev => prev.filter(x => x !== s)); }}
                style={{ background: skills.includes(s) ? 'rgba(92,240,212,0.15)' : 'rgba(124,92,252,0.08)', border: `1px solid ${skills.includes(s) ? 'rgba(92,240,212,0.4)' : 'rgba(124,92,252,0.25)'}`, borderRadius: 20, padding: '5px 12px', fontSize: 12, color: skills.includes(s) ? 'var(--accent3)' : '#c4b5fd', cursor: skills.includes(s) ? 'default' : 'pointer' }}>
                {skills.includes(s) ? '✓ ' : '+ '}{s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

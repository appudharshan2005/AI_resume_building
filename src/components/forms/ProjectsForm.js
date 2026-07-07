import React, { useState } from 'react';
import { Plus, Trash2, Sparkles, Loader } from 'lucide-react';
import { useResume } from '../../utils/ResumeContext';
import { generateProjectDesc } from '../../utils/gemini';
import toast from 'react-hot-toast';

export default function ProjectsForm() {
  const { resume, updateResume } = useResume();
  const projects = resume.projects || [];
  const [generating, setGenerating] = useState({});

  const addProject = () => updateResume('projects', [...projects, { id: Date.now(), name: '', techStack: '', description: '', link: '', github: '' }]);
  const removeProject = idx => updateResume('projects', projects.filter((_, i) => i !== idx));
  const update = (idx, field, val) => updateResume('projects', projects.map((p, i) => i === idx ? { ...p, [field]: val } : p));

  const handleGenerate = async (idx) => {
    const p = projects[idx];
    if (!p.name) return toast.error('Enter the project name first');
    setGenerating(prev => ({ ...prev, [idx]: true }));
    try {
      const desc = await generateProjectDesc(p.name, p.techStack || 'various technologies');
      update(idx, 'description', desc.trim());
      toast.success('Description generated!');
    } catch (e) { toast.error(e.message); }
    finally { setGenerating(prev => ({ ...prev, [idx]: false })); }
  };

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Projects</div>
        <button className="btn-primary" onClick={addProject} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', fontSize: 13 }}>
          <Plus size={14} /> Add Project
        </button>
      </div>
      {projects.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 20px', border: '1px dashed var(--border)', borderRadius: 'var(--radius)', fontSize: 14 }}>
          Showcase your best projects here.
        </div>
      )}
      {projects.map((project, idx) => (
        <div key={project.id} className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
            <button className="btn-danger" onClick={() => removeProject(idx)}><Trash2 size={12} /> Remove</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            <div className="form-group"><label>Project Name *</label><input value={project.name} onChange={e => update(idx, 'name', e.target.value)} placeholder="AI Chat App" /></div>
            <div className="form-group"><label>Tech Stack</label><input value={project.techStack} onChange={e => update(idx, 'techStack', e.target.value)} placeholder="React, Node.js, MongoDB" /></div>
            <div className="form-group"><label>Live Link</label><input value={project.link} onChange={e => update(idx, 'link', e.target.value)} placeholder="https://myapp.com" /></div>
            <div className="form-group"><label>GitHub Link</label><input value={project.github} onChange={e => update(idx, 'github', e.target.value)} placeholder="https://github.com/user/repo" /></div>
          </div>
          <div className="form-group">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <label style={{ margin: 0 }}>Description</label>
              <button onClick={() => handleGenerate(idx)} disabled={generating[idx]}
                style={{ background: 'rgba(124,92,252,0.1)', border: '1px solid rgba(124,92,252,0.3)', borderRadius: 6, padding: '4px 10px', fontSize: 12, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 6 }}>
                {generating[idx] ? <Loader size={12} className="spinner" /> : <Sparkles size={12} />}
                {generating[idx] ? 'Generating...' : 'AI Generate'}
              </button>
            </div>
            <textarea rows={3} value={project.description} onChange={e => update(idx, 'description', e.target.value)}
              placeholder="Describe what the project does, your role, and its impact..." />
          </div>
        </div>
      ))}
    </div>
  );
}

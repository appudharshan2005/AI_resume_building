import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResume } from '../../utils/ResumeContext';

export default function CertificationsForm() {
  const { resume, updateResume } = useResume();
  const certs = resume.certifications || [];

  const add = () => updateResume('certifications', [...certs, { id: Date.now(), name: '', issuer: '', date: '', url: '' }]);
  const remove = idx => updateResume('certifications', certs.filter((_, i) => i !== idx));
  const update = (idx, field, val) => updateResume('certifications', certs.map((c, i) => i === idx ? { ...c, [field]: val } : c));

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Certifications</div>
        <button className="btn-primary" onClick={add} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', fontSize: 13 }}>
          <Plus size={14} /> Add Certification
        </button>
      </div>
      {certs.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 20px', border: '1px dashed var(--border)', borderRadius: 'var(--radius)', fontSize: 14 }}>
          Add relevant certifications (AWS, Google, PMP, etc.)
        </div>
      )}
      {certs.map((cert, idx) => (
        <div key={cert.id} className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
            <button className="btn-danger" onClick={() => remove(idx)}><Trash2 size={12} /> Remove</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            <div className="form-group"><label>Certification Name *</label><input value={cert.name} onChange={e => update(idx, 'name', e.target.value)} placeholder="AWS Solutions Architect" /></div>
            <div className="form-group"><label>Issuing Organization</label><input value={cert.issuer} onChange={e => update(idx, 'issuer', e.target.value)} placeholder="Amazon Web Services" /></div>
            <div className="form-group"><label>Date Earned</label><input type="month" value={cert.date} onChange={e => update(idx, 'date', e.target.value)} /></div>
            <div className="form-group"><label>Credential URL</label><input value={cert.url} onChange={e => update(idx, 'url', e.target.value)} placeholder="https://credential.url" /></div>
          </div>
        </div>
      ))}
    </div>
  );
}

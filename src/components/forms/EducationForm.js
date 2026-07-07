import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResume } from '../../utils/ResumeContext';

const DEGREES = ['High School Diploma','Associate Degree','Bachelor\'s Degree','Master\'s Degree','MBA','Ph.D.','Certificate','Bootcamp','Other'];

export default function EducationForm() {
  const { resume, updateResume } = useResume();
  const education = resume.education || [];

  const addEdu = () => updateResume('education', [...education, { id: Date.now(), school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', honors: '' }]);
  const removeEdu = idx => updateResume('education', education.filter((_, i) => i !== idx));
  const update = (idx, field, val) => updateResume('education', education.map((e, i) => i === idx ? { ...e, [field]: val } : e));

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Education</div>
        <button className="btn-primary" onClick={addEdu} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', fontSize: 13 }}>
          <Plus size={14} /> Add Education
        </button>
      </div>
      {education.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 20px', border: '1px dashed var(--border)', borderRadius: 'var(--radius)', fontSize: 14 }}>
          No education added yet.
        </div>
      )}
      {education.map((edu, idx) => (
        <div key={edu.id} className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
            <button className="btn-danger" onClick={() => removeEdu(idx)}><Trash2 size={12} /> Remove</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            <div className="form-group"><label>School / University *</label><input value={edu.school} onChange={e => update(idx, 'school', e.target.value)} placeholder="MIT, Stanford..." /></div>
            <div className="form-group">
              <label>Degree</label>
              <select value={edu.degree} onChange={e => update(idx, 'degree', e.target.value)}>
                <option value="">Select degree</option>
                {DEGREES.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Field of Study</label><input value={edu.field} onChange={e => update(idx, 'field', e.target.value)} placeholder="Computer Science" /></div>
            <div className="form-group"><label>GPA (optional)</label><input value={edu.gpa} onChange={e => update(idx, 'gpa', e.target.value)} placeholder="3.8 / 4.0" /></div>
            <div className="form-group"><label>Start Date</label><input type="month" value={edu.startDate} onChange={e => update(idx, 'startDate', e.target.value)} /></div>
            <div className="form-group"><label>End Date (or Expected)</label><input type="month" value={edu.endDate} onChange={e => update(idx, 'endDate', e.target.value)} /></div>
            <div className="form-group" style={{ gridColumn: '1/3' }}><label>Honors / Achievements</label><input value={edu.honors} onChange={e => update(idx, 'honors', e.target.value)} placeholder="Dean's List, Summa Cum Laude, etc." /></div>
          </div>
        </div>
      ))}
    </div>
  );
}

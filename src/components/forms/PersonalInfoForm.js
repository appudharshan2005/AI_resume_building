import React from 'react';
import { useResume } from '../../utils/ResumeContext';

const INDUSTRIES = ['Technology','Finance','Healthcare','Marketing','Education','Design','Engineering','Sales','Legal','Data Science','Cybersecurity','Other'];

export default function PersonalInfoForm() {
  const { resume, updatePersonal, updateResume } = useResume();
  const { personal } = resume;

  const fields = [
    { key: 'name', label: 'Full Name *', placeholder: 'Jane Smith', col: 1 },
    { key: 'email', label: 'Email *', placeholder: 'jane@email.com', col: 1 },
    { key: 'phone', label: 'Phone', placeholder: '+1 (555) 000-0000', col: 1 },
    { key: 'location', label: 'Location', placeholder: 'New York, NY', col: 1 },
    { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'linkedin.com/in/janesmith', col: 2 },
    { key: 'portfolio', label: 'Portfolio / Website', placeholder: 'janesmith.dev', col: 2 },
  ];

  return (
    <div className="animate-in">
      <div className="section-title">Personal Information</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
        <div className="form-group" style={{ gridColumn: '1/2' }}>
          <label>Target Job Title *</label>
          <input value={resume.jobTitle} onChange={e => updateResume('jobTitle', e.target.value)} placeholder="e.g. Senior Frontend Developer" />
        </div>
        <div className="form-group" style={{ gridColumn: '2/3' }}>
          <label>Industry</label>
          <select value={resume.industry} onChange={e => updateResume('industry', e.target.value)}>
            <option value="">Select your industry</option>
            {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
        {fields.map(f => (
          <div className="form-group" key={f.key}>
            <label>{f.label}</label>
            <input value={personal[f.key] || ''} onChange={e => updatePersonal(f.key, e.target.value)} placeholder={f.placeholder} />
          </div>
        ))}
      </div>
    </div>
  );
}

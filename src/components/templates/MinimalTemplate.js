import React from 'react';
const fmt = (d) => { if (!d) return ''; const [y,m] = d.split('-'); return new Date(y,m-1).toLocaleDateString('en-US',{month:'short',year:'numeric'}); };

export default function MinimalTemplate({ resume }) {
  const { personal={}, jobTitle, summary, experience=[], education=[], skills=[], certifications=[], projects=[] } = resume;
  return (
    <div style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif', background: '#fff', color: '#1a1a1a', width: '210mm', minHeight: '297mm', margin: '0 auto', padding: '40px 48px', fontSize: 11 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 32, fontWeight: 300, margin: 0, letterSpacing: '-1px', color: '#111' }}>{personal.name || 'Your Name'}</h1>
        {jobTitle && <div style={{ fontSize: 13, color: '#888', marginTop: 4, letterSpacing: '0.5px' }}>{jobTitle}</div>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 20px', marginTop: 8, fontSize: 10, color: '#666' }}>
          {[personal.email, personal.phone, personal.location, personal.linkedin].filter(Boolean).map((v,i) => <span key={i}>{v}</span>)}
        </div>
      </div>
      {summary && <MinSection title="About"><p style={{ fontSize: 10.5, lineHeight: 1.8, color: '#444' }}>{summary}</p></MinSection>}
      {experience.length > 0 && <MinSection title="Experience">
        {experience.map((exp,i) => (
          <div key={i} style={{ marginBottom: 18, display: 'grid', gridTemplateColumns: '120px 1fr', gap: '0 20px' }}>
            <div style={{ fontSize: 10, color: '#999', paddingTop: 2 }}>{fmt(exp.startDate)}<br/>—<br/>{exp.current ? 'Present' : fmt(exp.endDate)}</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 11 }}>{exp.position}</div>
              <div style={{ fontSize: 10.5, color: '#777', marginBottom: 6 }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</div>
              <ul style={{ paddingLeft: 14, margin: 0 }}>
                {exp.bullets?.filter(b=>b.trim()).map((b,bi) => <li key={bi} style={{ fontSize: 10.5, marginBottom: 3, color: '#333', lineHeight: 1.6 }}>{b}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </MinSection>}
      {education.length > 0 && <MinSection title="Education">
        {education.map((edu,i) => (
          <div key={i} style={{ marginBottom: 12, display: 'grid', gridTemplateColumns: '120px 1fr', gap: '0 20px' }}>
            <div style={{ fontSize: 10, color: '#999' }}>{fmt(edu.endDate) || 'Present'}</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 11 }}>{edu.degree}{edu.field ? ` · ${edu.field}` : ''}</div>
              <div style={{ fontSize: 10.5, color: '#777' }}>{edu.school}{edu.gpa ? ` · GPA ${edu.gpa}` : ''}</div>
            </div>
          </div>
        ))}
      </MinSection>}
      {skills.length > 0 && <MinSection title="Skills">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {skills.map(s => <span key={s} style={{ fontSize: 10, border: '1px solid #ddd', borderRadius: 3, padding: '3px 8px', color: '#555' }}>{s}</span>)}
        </div>
      </MinSection>}
      {projects.length > 0 && <MinSection title="Projects">
        {projects.map((p,i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <div style={{ fontWeight: 600, fontSize: 11 }}>{p.name} {p.techStack && <span style={{ fontWeight: 400, fontSize: 10, color: '#888' }}>— {p.techStack}</span>}</div>
            {p.description && <p style={{ fontSize: 10.5, color: '#555', marginTop: 2, lineHeight: 1.6 }}>{p.description}</p>}
          </div>
        ))}
      </MinSection>}
    </div>
  );
}
function MinSection({ title, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '2px', color: '#aaa', marginBottom: 12 }}>{title}</div>
      {children}
    </div>
  );
}

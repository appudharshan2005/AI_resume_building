import React from 'react';
const fmt = (d) => { if (!d) return ''; const [y,m] = d.split('-'); return new Date(y,m-1).toLocaleDateString('en-US',{month:'short',year:'numeric'}); };

export default function ClassicTemplate({ resume }) {
  const { personal={}, jobTitle, summary, experience=[], education=[], skills=[], certifications=[], projects=[] } = resume;
  return (
    <div style={{ fontFamily: 'Times New Roman, serif', background: '#fff', color: '#1a1a1a', width: '210mm', minHeight: '297mm', margin: '0 auto', padding: '32px 36px', fontSize: 11 }}>
      <div style={{ textAlign: 'center', borderBottom: '2px solid #1a1a1a', paddingBottom: 16, marginBottom: 16 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: '2px', textTransform: 'uppercase' }}>{personal.name || 'Your Name'}</h1>
        {jobTitle && <div style={{ fontSize: 13, color: '#555', marginTop: 4 }}>{jobTitle}</div>}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '4px 16px', marginTop: 8, fontSize: 10 }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </div>
      {summary && <ClassicSection title="Objective"><p style={{ fontSize: 10.5, lineHeight: 1.7 }}>{summary}</p></ClassicSection>}
      {experience.length > 0 && <ClassicSection title="Professional Experience">
        {experience.map((exp,i) => (
          <div key={i} style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div><strong style={{ fontSize: 11 }}>{exp.position}</strong>, <em style={{ fontSize: 10.5 }}>{exp.company}</em>{exp.location ? `, ${exp.location}` : ''}</div>
              <span style={{ fontSize: 10, color: '#555', whiteSpace: 'nowrap' }}>{fmt(exp.startDate)} – {exp.current ? 'Present' : fmt(exp.endDate)}</span>
            </div>
            <ul style={{ paddingLeft: 18, marginTop: 4 }}>
              {exp.bullets?.filter(b=>b.trim()).map((b,bi) => <li key={bi} style={{ fontSize: 10.5, marginBottom: 3 }}>{b}</li>)}
            </ul>
          </div>
        ))}
      </ClassicSection>}
      {education.length > 0 && <ClassicSection title="Education">
        {education.map((edu,i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div><strong>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</strong>, {edu.school}{edu.gpa ? `, GPA: ${edu.gpa}` : ''}</div>
            <span style={{ fontSize: 10, color: '#555' }}>{fmt(edu.startDate)} – {fmt(edu.endDate)}</span>
          </div>
        ))}
      </ClassicSection>}
      {skills.length > 0 && <ClassicSection title="Skills"><p style={{ fontSize: 10.5 }}>{skills.join(' · ')}</p></ClassicSection>}
      {certifications.length > 0 && <ClassicSection title="Certifications">
        {certifications.map((c,i) => <div key={i} style={{ fontSize: 10.5, marginBottom: 4 }}><strong>{c.name}</strong>{c.issuer ? ` – ${c.issuer}` : ''}{c.date ? ` (${fmt(c.date)})` : ''}</div>)}
      </ClassicSection>}
      {projects.length > 0 && <ClassicSection title="Projects">
        {projects.map((p,i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <strong style={{ fontSize: 11 }}>{p.name}</strong>{p.techStack ? <span style={{ fontSize: 10, color: '#666' }}> | {p.techStack}</span> : ''}
            {p.description && <p style={{ fontSize: 10.5, marginTop: 2, lineHeight: 1.6 }}>{p.description}</p>}
          </div>
        ))}
      </ClassicSection>}
    </div>
  );
}
function ClassicSection({ title, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontWeight: 700, fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #1a1a1a', paddingBottom: 3, marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  );
}

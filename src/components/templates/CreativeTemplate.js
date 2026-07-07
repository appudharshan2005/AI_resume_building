import React from 'react';
const fmt = (d) => { if (!d) return ''; const [y,m] = d.split('-'); return new Date(y,m-1).toLocaleDateString('en-US',{month:'short',year:'numeric'}); };

export default function CreativeTemplate({ resume }) {
  const { personal={}, jobTitle, summary, experience=[], education=[], skills=[], certifications=[], projects=[] } = resume;
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#fff', color: '#1a1a1a', width: '210mm', minHeight: '297mm', margin: '0 auto', fontSize: 11, display: 'grid', gridTemplateColumns: '200px 1fr' }}>
      <div style={{ background: '#1e1b4b', color: '#fff', padding: '32px 20px', minHeight: '297mm' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, #818cf8, #c084fc)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, marginBottom: 16 }}>
          {(personal.name || 'Y').charAt(0)}
        </div>
        <h1 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px', lineHeight: 1.2 }}>{personal.name || 'Your Name'}</h1>
        <div style={{ fontSize: 10.5, color: '#a5b4fc', marginBottom: 20, fontStyle: 'italic' }}>{jobTitle}</div>
        <CrSec title="Contact">
          {personal.email && <div style={{ fontSize: 9.5, marginBottom: 5, wordBreak: 'break-all' }}>✉ {personal.email}</div>}
          {personal.phone && <div style={{ fontSize: 9.5, marginBottom: 5 }}>✆ {personal.phone}</div>}
          {personal.location && <div style={{ fontSize: 9.5, marginBottom: 5 }}>⌖ {personal.location}</div>}
          {personal.linkedin && <div style={{ fontSize: 9.5, marginBottom: 5, wordBreak: 'break-all' }}>in {personal.linkedin}</div>}
        </CrSec>
        {skills.length > 0 && <CrSec title="Skills">
          {skills.map(s => (
            <div key={s} style={{ marginBottom: 5 }}>
              <div style={{ fontSize: 9.5, marginBottom: 2 }}>{s}</div>
              <div style={{ height: 3, background: 'rgba(255,255,255,0.2)', borderRadius: 2 }}><div style={{ height: '100%', background: 'linear-gradient(90deg,#818cf8,#c084fc)', borderRadius: 2, width: `${60+Math.random()*35}%` }} /></div>
            </div>
          ))}
        </CrSec>}
        {education.length > 0 && <CrSec title="Education">
          {education.map((edu,i) => <div key={i} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 9.5, fontWeight: 700 }}>{edu.degree}</div>
            <div style={{ fontSize: 9, color: '#a5b4fc' }}>{edu.school}</div>
            <div style={{ fontSize: 8.5, color: '#818cf8', marginTop: 1 }}>{fmt(edu.endDate) || 'Present'}</div>
          </div>)}
        </CrSec>}
      </div>
      <div style={{ padding: '28px 28px' }}>
        {summary && <CrRSec title="Profile"><p style={{ fontSize: 10.5, color: '#374151', lineHeight: 1.7 }}>{summary}</p></CrRSec>}
        {experience.length > 0 && <CrRSec title="Experience">
          {experience.map((exp,i) => (
            <div key={i} style={{ marginBottom: 16, paddingLeft: 12, borderLeft: '3px solid #818cf8' }}>
              <div style={{ fontWeight: 700, fontSize: 11 }}>{exp.position}</div>
              <div style={{ fontSize: 10.5, color: '#6d28d9', fontWeight: 600 }}>{exp.company}</div>
              <div style={{ fontSize: 9.5, color: '#9ca3af', marginBottom: 5 }}>{fmt(exp.startDate)} – {exp.current ? 'Present' : fmt(exp.endDate)}</div>
              <ul style={{ paddingLeft: 14, margin: 0 }}>
                {exp.bullets?.filter(b=>b.trim()).map((b,bi) => <li key={bi} style={{ fontSize: 10.5, marginBottom: 3, color: '#374151', lineHeight: 1.6 }}>{b}</li>)}
              </ul>
            </div>
          ))}
        </CrRSec>}
        {projects.length > 0 && <CrRSec title="Projects">
          {projects.map((p,i) => (
            <div key={i} style={{ marginBottom: 12, background: '#f5f3ff', borderRadius: 6, padding: '10px 12px' }}>
              <div style={{ fontWeight: 700, fontSize: 11, color: '#1e1b4b' }}>{p.name}</div>
              {p.techStack && <div style={{ fontSize: 9.5, color: '#7c3aed', marginBottom: 4 }}>{p.techStack}</div>}
              {p.description && <p style={{ fontSize: 10.5, color: '#4b5563', lineHeight: 1.6, margin: 0 }}>{p.description}</p>}
            </div>
          ))}
        </CrRSec>}
        {certifications.length > 0 && <CrRSec title="Certifications">
          {certifications.map((c,i) => <div key={i} style={{ fontSize: 10.5, marginBottom: 5 }}><strong>{c.name}</strong> – {c.issuer}</div>)}
        </CrRSec>}
      </div>
    </div>
  );
}
function CrSec({ title, children }) {
  return <div style={{ marginBottom: 20 }}><div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '2px', color: '#818cf8', marginBottom: 8 }}>{title}</div>{children}</div>;
}
function CrRSec({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 10, color: '#1e1b4b', borderBottom: '2px solid #ede9fe', paddingBottom: 4 }}>{title}</div>
      {children}
    </div>
  );
}

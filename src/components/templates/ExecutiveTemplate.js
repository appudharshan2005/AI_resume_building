import React from 'react';
const fmt = (d) => { if (!d) return ''; const [y,m] = d.split('-'); return new Date(y,m-1).toLocaleDateString('en-US',{month:'short',year:'numeric'}); };

export default function ExecutiveTemplate({ resume }) {
  const { personal={}, jobTitle, summary, experience=[], education=[], skills=[], certifications=[], projects=[] } = resume;
  return (
    <div style={{ fontFamily: 'Georgia, serif', background: '#fff', color: '#1a1a1a', width: '210mm', minHeight: '297mm', margin: '0 auto', padding: '36px 44px', fontSize: 11 }}>
      <div style={{ borderTop: '4px solid #92400e', borderBottom: '1px solid #d97706', padding: '18px 0', marginBottom: 24, textAlign: 'center' }}>
        <h1 style={{ fontSize: 30, fontWeight: 700, margin: 0, letterSpacing: '3px', textTransform: 'uppercase', color: '#1c1917' }}>{personal.name || 'Your Name'}</h1>
        {jobTitle && <div style={{ fontSize: 13, color: '#92400e', marginTop: 5, letterSpacing: '2px', textTransform: 'uppercase', fontStyle: 'italic' }}>{jobTitle}</div>}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0 20px', marginTop: 10, fontSize: 10 }}>
          {[personal.email, personal.phone, personal.location, personal.linkedin].filter(Boolean).map((v,i) => <span key={i} style={{ color: '#57534e' }}>{v}</span>)}
        </div>
      </div>
      {summary && <ExSec title="Executive Profile"><p style={{ fontSize: 11, lineHeight: 1.8, color: '#292524', fontStyle: 'italic' }}>{summary}</p></ExSec>}
      {skills.length > 0 && <ExSec title="Core Competencies">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '4px 20px' }}>
          {skills.map(s => <div key={s} style={{ fontSize: 10.5, paddingLeft: 10, borderLeft: '2px solid #d97706', color: '#292524' }}>{s}</div>)}
        </div>
      </ExSec>}
      {experience.length > 0 && <ExSec title="Professional Experience">
        {experience.map((exp,i) => (
          <div key={i} style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px dotted #e7e5e4', paddingBottom: 4, marginBottom: 6 }}>
              <div><span style={{ fontWeight: 700, fontSize: 12 }}>{exp.position}</span> <span style={{ color: '#92400e', fontSize: 11 }}>| {exp.company}</span></div>
              <span style={{ fontSize: 10, color: '#78716c', whiteSpace: 'nowrap' }}>{fmt(exp.startDate)} – {exp.current ? 'Present' : fmt(exp.endDate)}</span>
            </div>
            <ul style={{ paddingLeft: 18 }}>
              {exp.bullets?.filter(b=>b.trim()).map((b,bi) => <li key={bi} style={{ fontSize: 10.5, marginBottom: 4, lineHeight: 1.7, color: '#292524' }}>{b}</li>)}
            </ul>
          </div>
        ))}
      </ExSec>}
      {education.length > 0 && <ExSec title="Education">
        {education.map((edu,i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div><strong>{edu.degree}{edu.field ? `, ${edu.field}` : ''}</strong> — {edu.school}{edu.honors ? ` | ${edu.honors}` : ''}</div>
            <span style={{ fontSize: 10, color: '#78716c', whiteSpace: 'nowrap' }}>{fmt(edu.endDate)}</span>
          </div>
        ))}
      </ExSec>}
      {certifications.length > 0 && <ExSec title="Certifications & Awards">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          {certifications.map((c,i) => <div key={i} style={{ fontSize: 10.5 }}><strong>{c.name}</strong>{c.issuer ? ` — ${c.issuer}` : ''}</div>)}
        </div>
      </ExSec>}
    </div>
  );
}
function ExSec({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '2px', color: '#92400e', marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  );
}

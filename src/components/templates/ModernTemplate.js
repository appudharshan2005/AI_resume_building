import React from 'react';

const colors = {
  violet: { primary: '#6d28d9', light: '#ede9fe', text: '#4c1d95' },
  blue:   { primary: '#1d4ed8', light: '#dbeafe', text: '#1e3a8a' },
  green:  { primary: '#065f46', light: '#d1fae5', text: '#064e3b' },
  red:    { primary: '#be123c', light: '#ffe4e6', text: '#881337' },
  gray:   { primary: '#374151', light: '#f3f4f6', text: '#111827' },
};

const fmt = (date) => {
  if (!date) return '';
  const [y, m] = date.split('-');
  return new Date(y, m - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

export default function ModernTemplate({ resume }) {
  const { personal = {}, jobTitle, summary, experience = [], education = [], skills = [], certifications = [], projects = [], colorScheme = 'violet' } = resume;
  const c = colors[colorScheme] || colors.violet;

  return (
    <div style={{ fontFamily: 'Georgia, serif', background: '#fff', color: '#1a1a1a', width: '210mm', minHeight: '297mm', margin: '0 auto', fontSize: 11, lineHeight: 1.5 }}>
      {/* Header */}
      <div style={{ background: c.primary, color: '#fff', padding: '28px 36px 24px' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: '-0.5px' }}>{personal.name || 'Your Name'}</h1>
        <div style={{ fontSize: 14, opacity: 0.85, marginTop: 4, fontStyle: 'italic' }}>{jobTitle || 'Job Title'}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px', marginTop: 10, fontSize: 10.5, opacity: 0.9 }}>
          {personal.email && <span>✉ {personal.email}</span>}
          {personal.phone && <span>✆ {personal.phone}</span>}
          {personal.location && <span>⌖ {personal.location}</span>}
          {personal.linkedin && <span>in {personal.linkedin}</span>}
          {personal.portfolio && <span>⊕ {personal.portfolio}</span>}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.2fr', gap: 0 }}>
        {/* Left sidebar */}
        <div style={{ background: '#f8f8f8', padding: '24px 20px', borderRight: '1px solid #e5e5e5' }}>
          {skills.length > 0 && (
            <Section title="Skills" color={c.primary}>
              {skills.map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: c.primary, flexShrink: 0 }} />
                  <span style={{ fontSize: 10.5 }}>{s}</span>
                </div>
              ))}
            </Section>
          )}

          {education.length > 0 && (
            <Section title="Education" color={c.primary}>
              {education.map((edu, i) => (
                <div key={i} style={{ marginBottom: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 10.5 }}>{edu.school}</div>
                  {edu.degree && <div style={{ fontSize: 10, color: '#555' }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</div>}
                  {(edu.startDate || edu.endDate) && <div style={{ fontSize: 9.5, color: '#888', marginTop: 2 }}>{fmt(edu.startDate)} – {fmt(edu.endDate) || 'Present'}</div>}
                  {edu.gpa && <div style={{ fontSize: 9.5, color: '#888' }}>GPA: {edu.gpa}</div>}
                  {edu.honors && <div style={{ fontSize: 9.5, color: c.text, fontStyle: 'italic' }}>{edu.honors}</div>}
                </div>
              ))}
            </Section>
          )}

          {certifications.length > 0 && (
            <Section title="Certifications" color={c.primary}>
              {certifications.map((cert, i) => (
                <div key={i} style={{ marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 10.5 }}>{cert.name}</div>
                  {cert.issuer && <div style={{ fontSize: 9.5, color: '#777' }}>{cert.issuer}</div>}
                  {cert.date && <div style={{ fontSize: 9.5, color: '#999' }}>{fmt(cert.date)}</div>}
                </div>
              ))}
            </Section>
          )}
        </div>

        {/* Right main */}
        <div style={{ padding: '24px 28px' }}>
          {summary && (
            <Section title="Professional Summary" color={c.primary}>
              <p style={{ fontSize: 10.5, color: '#333', lineHeight: 1.7 }}>{summary}</p>
            </Section>
          )}

          {experience.length > 0 && (
            <Section title="Work Experience" color={c.primary}>
              {experience.map((exp, i) => (
                <div key={i} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 11.5 }}>{exp.position}</div>
                      <div style={{ color: c.primary, fontSize: 10.5, fontWeight: 600 }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</div>
                    </div>
                    <div style={{ fontSize: 9.5, color: '#888', whiteSpace: 'nowrap', marginLeft: 8 }}>
                      {fmt(exp.startDate)} – {exp.current ? 'Present' : fmt(exp.endDate)}
                    </div>
                  </div>
                  <ul style={{ paddingLeft: 16, marginTop: 6 }}>
                    {exp.bullets?.filter(b => b.trim()).map((b, bi) => (
                      <li key={bi} style={{ fontSize: 10.5, color: '#333', marginBottom: 3, lineHeight: 1.6 }}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </Section>
          )}

          {projects.length > 0 && (
            <Section title="Projects" color={c.primary}>
              {projects.map((p, i) => (
                <div key={i} style={{ marginBottom: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 11 }}>{p.name} {p.techStack && <span style={{ fontSize: 9.5, fontWeight: 400, color: '#777' }}>| {p.techStack}</span>}</div>
                  {p.description && <p style={{ fontSize: 10.5, color: '#444', marginTop: 2, lineHeight: 1.6 }}>{p.description}</p>}
                  <div style={{ fontSize: 9.5, color: c.primary, marginTop: 2 }}>
                    {p.link && <span style={{ marginRight: 12 }}>🔗 {p.link}</span>}
                    {p.github && <span>GitHub: {p.github}</span>}
                  </div>
                </div>
              ))}
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontFamily: "'Arial', sans-serif", fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '1.5px', color, borderBottom: `2px solid ${color}`, paddingBottom: 4, marginBottom: 10 }}>
        {title}
      </div>
      {children}
    </div>
  );
}

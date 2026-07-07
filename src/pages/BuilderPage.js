import React, { useState } from 'react';
import { Download, Eye, EyeOff, Loader } from 'lucide-react';
import toast from 'react-hot-toast';
import { useResume } from '../utils/ResumeContext';
import { exportToPDF } from '../utils/pdfExport';

import PersonalInfoForm    from '../components/forms/PersonalInfoForm';
import SummaryForm         from '../components/forms/SummaryForm';
import ExperienceForm      from '../components/forms/ExperienceForm';
import EducationForm       from '../components/forms/EducationForm';
import SkillsForm          from '../components/forms/SkillsForm';
import ProjectsForm        from '../components/forms/ProjectsForm';
import CertificationsForm  from '../components/forms/CertificationsForm';
import TemplateSelector    from '../components/ui/TemplateSelector';
import ATSAnalyzer         from '../components/ui/ATSAnalyzer';
import TailorResume        from '../components/ui/TailorResume';
import APIKeyBanner        from '../components/ui/APIKeyBanner';
import ResumePreview       from '../components/preview/ResumePreview';

const STEPS = [
  { id:'personal',       label:'Personal',   icon:'👤', component:PersonalInfoForm   },
  { id:'summary',        label:'Summary',    icon:'📝', component:SummaryForm        },
  { id:'experience',     label:'Experience', icon:'💼', component:ExperienceForm     },
  { id:'education',      label:'Education',  icon:'🎓', component:EducationForm      },
  { id:'skills',         label:'Skills',     icon:'⚡', component:SkillsForm         },
  { id:'projects',       label:'Projects',   icon:'🚀', component:ProjectsForm       },
  { id:'certs',          label:'Certs',      icon:'🏆', component:CertificationsForm },
  { id:'template',       label:'Template',   icon:'🎨', component:TemplateSelector   },
  { id:'ats',            label:'ATS Score',  icon:'🎯', component:ATSAnalyzer        },
  { id:'tailor',         label:'Tailor',     icon:'✨', component:TailorResume       },
];

export default function BuilderPage() {
  const { resume, activeStep, setActiveStep } = useResume();
  const [showPreview, setShowPreview] = useState(true);
  const [exporting, setExporting]     = useState(false);

  const ActiveComponent = STEPS[activeStep].component;

  // PDF export — reads the hidden #resume-pdf-target element rendered by ResumePreview
  const handleExport = async () => {
    setExporting(true);
    const name = resume.personal?.name?.trim() || 'resume';
    try {
      await exportToPDF(`${name.replace(/\s+/g, '_')}_resume.pdf`);
      toast.success('✅ Resume downloaded!');
    } catch (e) {
      toast.error('Export failed: ' + e.message);
      console.error(e);
    } finally {
      setExporting(false);
    }
  };

  const ExportBtn = ({ small }) => (
    <button
      className="btn-primary"
      onClick={handleExport}
      disabled={exporting}
      style={{ padding: small ? '6px 14px' : '12px 24px', fontSize: small ? 12 : 14,
               display:'flex', alignItems:'center', gap:6 }}
    >
      {exporting ? <Loader size={small?12:15} className="spinner" /> : <Download size={small?12:15} />}
      {exporting ? 'Exporting…' : 'Export PDF'}
    </button>
  );

  return (
    <div style={{ display:'flex', height:'calc(100vh - 64px)', overflow:'hidden' }}>

      {/* ── Step sidebar ─────────────────────────────────────── */}
      <div style={{ width:72, background:'var(--surface)', borderRight:'1px solid var(--border)',
        display:'flex', flexDirection:'column', alignItems:'center',
        padding:'12px 0', gap:4, overflowY:'auto', flexShrink:0 }}>
        {STEPS.map((step, idx) => (
          <button key={step.id} onClick={() => setActiveStep(idx)} title={step.label}
            style={{ width:52, padding:'10px 4px', borderRadius:10, border:'none',
              background: activeStep===idx ? 'rgba(124,92,252,0.2)' : 'transparent',
              cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center',
              gap:4, transition:'all 0.2s', outline: activeStep===idx ? '2px solid var(--accent)' : 'none' }}>
            <span style={{ fontSize:18 }}>{step.icon}</span>
            <span style={{ fontSize:9, color: activeStep===idx ? '#c4b5fd' : 'var(--text-muted)',
              textAlign:'center', lineHeight:1.2 }}>{step.label}</span>
          </button>
        ))}
      </div>

      {/* ── Form panel ──────────────────────────────────────── */}
      <div style={{ flex:'0 0 420px', borderRight:'1px solid var(--border)',
        display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <div style={{ flex:1, overflowY:'auto', padding:24 }}>
          <APIKeyBanner />
          <ActiveComponent />
        </div>
        {/* Step navigation */}
        <div style={{ padding:'12px 24px', borderTop:'1px solid var(--border)', display:'flex', gap:10 }}>
          {activeStep > 0 && (
            <button className="btn-ghost" onClick={() => setActiveStep(a => a-1)} style={{ flex:1 }}>
              ← Back
            </button>
          )}
          {activeStep < STEPS.length-1 ? (
            <button className="btn-primary" onClick={() => setActiveStep(a => a+1)} style={{ flex:2 }}>
              Next →
            </button>
          ) : (
            <div style={{ flex:2 }}><ExportBtn /></div>
          )}
        </div>
      </div>

      {/* ── Preview panel ────────────────────────────────────── */}
      <div style={{ flex:1, background:'#1a1a24', overflow:'auto', position:'relative' }}>
        {/* Toolbar */}
        <div style={{ position:'sticky', top:0, zIndex:10, display:'flex',
          justifyContent:'space-between', alignItems:'center', padding:'10px 16px',
          background:'rgba(26,26,36,0.95)', borderBottom:'1px solid var(--border)',
          backdropFilter:'blur(8px)' }}>
          <span style={{ fontSize:12, color:'var(--text-muted)', fontWeight:600 }}>
            LIVE PREVIEW — {resume.template} Template
          </span>
          <div style={{ display:'flex', gap:8 }}>
            <button className="btn-ghost" onClick={() => setShowPreview(p => !p)}
              style={{ padding:'6px 12px', fontSize:12, display:'flex', alignItems:'center', gap:6 }}>
              {showPreview ? <EyeOff size={13} /> : <Eye size={13} />}
              {showPreview ? 'Hide' : 'Show'}
            </button>
            <ExportBtn small />
          </div>
        </div>

        {/* Preview area */}
        <div style={{ padding:24, display:'flex', justifyContent:'center' }}>
          {showPreview && (
            <div style={{ height:540, overflow:'hidden', borderRadius:8,
              boxShadow:'0 20px 60px rgba(0,0,0,0.5)', background:'#fff' }}>
              <ResumePreview scale={0.52} />
            </div>
          )}
        </div>

        {/* ResumePreview MUST always be in DOM for PDF export to work */}
        {!showPreview && (
          <div style={{ position:'absolute', left:'-9999px', top:0, width:'794px',
            overflow:'visible', pointerEvents:'none' }}>
            <ResumePreview scale={1} />
          </div>
        )}
      </div>
    </div>
  );
}

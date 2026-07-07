import React from 'react';
import { useResume } from '../../utils/ResumeContext';
import ModernTemplate from '../templates/ModernTemplate';
import ClassicTemplate from '../templates/ClassicTemplate';
import MinimalTemplate from '../templates/MinimalTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import ExecutiveTemplate from '../templates/ExecutiveTemplate';

const TEMPLATES = {
  Modern: ModernTemplate,
  Classic: ClassicTemplate,
  Minimal: MinimalTemplate,
  Creative: CreativeTemplate,
  Executive: ExecutiveTemplate,
};

/**
 * Renders:
 * 1. A scaled visible preview for the user
 * 2. A hidden full-size div id="resume-pdf-target" used exclusively by pdfExport.js
 */
export default function ResumePreview({ scale = 0.55 }) {
  const { resume } = useResume();
  const Template = TEMPLATES[resume.template] || ModernTemplate;

  return (
    <>
      {/* Visible scaled preview */}
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'top center', pointerEvents: 'none' }}>
        <Template resume={resume} />
      </div>

      {/* Hidden full-size render — PDF export reads this element */}
      <div
        id="resume-pdf-target"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          width: '794px',       /* A4 width at 96dpi */
          background: '#ffffff',
          pointerEvents: 'none',
          zIndex: -999,
          overflow: 'visible',
        }}
      >
        <Template resume={resume} />
      </div>
    </>
  );
}

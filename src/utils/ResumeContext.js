import React, { createContext, useContext, useState, useCallback } from 'react';

const ResumeContext = createContext(null);

export const defaultResume = {
  personal: { name: '', email: '', phone: '', location: '', linkedin: '', portfolio: '' },
  jobTitle: '',
  industry: '',
  summary: '',
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  projects: [],
  template: 'Modern',
  colorScheme: 'violet'
};

export function ResumeProvider({ children }) {
  const [resume, setResume] = useState(defaultResume);
  const [activeStep, setActiveStep] = useState(0);

  const updateResume = useCallback((section, value) =>
    setResume(prev => ({ ...prev, [section]: value })), []);

  const updatePersonal = useCallback((field, value) =>
    setResume(prev => ({ ...prev, personal: { ...prev.personal, [field]: value } })), []);

  const resetResume = useCallback(() => setResume(defaultResume), []);

  return (
    <ResumeContext.Provider value={{ resume, setResume, updateResume, updatePersonal, resetResume, activeStep, setActiveStep }}>
      {children}
    </ResumeContext.Provider>
  );
}

export const useResume = () => {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
};

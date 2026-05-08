/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useLocalStorage } from 'react-use';
import { CVData, TemplateId, CVStore, Suggestion } from '../types';
import { INITIAL_CV_DATA } from '../constants';

export const useCVData = () => {
  const [persistedData, setPersistedData] = useLocalStorage<CVStore>('cv-pro-storage', {
    data: INITIAL_CV_DATA,
    templateId: 'modern',
    accentColor: '#2563eb',
    skillSuggestions: [],
  });

  const [cvData, setCvData] = useState<CVData>(persistedData?.data || INITIAL_CV_DATA);
  const [templateId, setTemplateId] = useState<TemplateId>(persistedData?.templateId || 'modern');
  const [accentColor, setAccentColor] = useState<string>(persistedData?.accentColor || '#2563eb');
  const [suggestions, setSuggestions] = useState<Suggestion[]>(persistedData?.skillSuggestions || []);

  useEffect(() => {
    setPersistedData({
      data: cvData,
      templateId: templateId,
      accentColor: accentColor,
      skillSuggestions: suggestions,
    });
  }, [cvData, templateId, accentColor, suggestions, setPersistedData]);

  const updatePersonalInfo = (info: Partial<CVData['personalInfo']>) => {
    setCvData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info }
    }));
  };

  const updateExperiences = (experiences: CVData['experiences']) => {
    setCvData(prev => ({ ...prev, experiences }));
  };

  const updateEducation = (education: CVData['education']) => {
    setCvData(prev => ({ ...prev, education }));
  };

  const updateCertifications = (certifications: CVData['certifications']) => {
    setCvData(prev => ({ ...prev, certifications }));
  };

  const updateSkills = (skills: CVData['skills']) => {
    setCvData(prev => ({ ...prev, skills }));
  };

  const updateLanguages = (languages: CVData['languages']) => {
    setCvData(prev => ({ ...prev, languages }));
  };

  return {
    cvData,
    templateId,
    accentColor,
    suggestions,
    setSuggestions,
    setTemplateId,
    setAccentColor,
    updatePersonalInfo,
    updateExperiences,
    updateEducation,
    updateCertifications,
    updateSkills,
    updateLanguages,
  };
};

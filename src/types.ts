/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  twitter: string;
  summary: string;
  jobTitle: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
}

export interface Language {
  id: string;
  name: string;
  level: string;
}

export interface CVData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: Skill[];
  languages: Language[];
}

export type TemplateId = 
  | 'classic' 
  | 'modern' 
  | 'minimal' 
  | 'creative' 
  | 'corporate' 
  | 'elegant' 
  | 'tech' 
  | 'executive' 
  | 'compact' 
  | 'bold' 
  | 'sidebar' 
  | 'professional';

export interface Suggestion {
  id: string;
  name: string;
  category?: string;
}

export interface CVStore {
  data: CVData;
  templateId: TemplateId;
  accentColor: string;
  skillSuggestions?: Suggestion[];
}

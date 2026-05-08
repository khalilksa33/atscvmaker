/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CVData, TemplateId } from './types';

export const INITIAL_CV_DATA: CVData = {
  personalInfo: {
    fullName: 'Alex Johnson',
    jobTitle: 'Senior Software Engineer',
    email: 'alex.johnson@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    website: 'alexjohnson.dev',
    linkedin: 'linkedin.com/in/alexjohnson',
    github: 'github.com/alexjohnson',
    twitter: 'twitter.com/alexj_dev',
    summary: 'Experienced Software Engineer with over 8 years of expertise in full-stack development. Proven record of delivering scalable web applications and leading high-performing teams.',
  },
  experiences: [
    {
      id: 'exp1',
      company: 'Tech Innovators Inc.',
      position: 'Senior Developer',
      location: 'San Francisco, CA',
      startDate: '2020-03',
      endDate: '',
      current: true,
      description: '• Led development of a cloud-based SaaS platform serving 50k+ daily users.\n• Improved system performance by 40% through code optimization and microservices migration.\n• Mentored a team of 5 junior developers.',
    },
    {
      id: 'exp2',
      company: 'Digital Solutions LLC',
      position: 'Full Stack Engineer',
      location: 'Austin, TX',
      startDate: '2016-06',
      endDate: '2020-02',
      current: false,
      description: '• Developed and maintained multiple client projects using React and Node.js.\n• Implemented automated testing reducing production bugs by 25%.\n• Coordinated with designers to ensure pixel-perfect implementation.',
    }
  ],
  education: [
    {
      id: 'edu1',
      school: 'University of Technology',
      degree: 'B.S. in Computer Science',
      location: 'Austin, TX',
      startDate: '2012-09',
      endDate: '2016-05',
      current: false,
      description: 'Specialization in Distributed Systems. GPA: 3.8/4.0',
    }
  ],
  certifications: [
    {
      id: 'cert1',
      name: 'AWS Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2021-11',
    }
  ],
  skills: [
    { id: 'skill1', name: 'TypeScript', level: 5 },
    { id: 'skill2', name: 'React/Next.js', level: 5 },
    { id: 'skill3', name: 'Node.js', level: 4 },
    { id: 'skill4', name: 'Python', level: 4 },
    { id: 'skill5', name: 'SQL/NoSQL', level: 4 },
  ],
  languages: [
    { id: 'lang1', name: 'English', level: 'Native' },
    { id: 'lang2', name: 'Spanish', level: 'Conversational' },
  ],
};

export const TEMPLATES: { id: TemplateId; name: string; description: string }[] = [
  { id: 'classic', name: 'Classic', description: 'Traditional academic layout' },
  { id: 'modern', name: 'Modern', description: 'Clean and contemporary design' },
  { id: 'minimal', name: 'Minimalist', description: 'Focus on content, very clean' },
  { id: 'corporate', name: 'Corporate', description: 'Strong and professional blue-themed' },
  { id: 'tech', name: 'Technical', description: 'Perfect for engineering roles' },
  { id: 'executive', name: 'Executive', description: 'Sophisticated serif-based design' },
  { id: 'creative', name: 'Creative', description: 'Dynamic layout with accents' },
  { id: 'elegant', name: 'Elegant', description: 'Refined spacing and typography' },
  { id: 'bold', name: 'Bold', description: 'Stand out with strong headers' },
  { id: 'sidebar', name: 'Sidebar', description: 'Modern two-column layout' },
  { id: 'compact', name: 'Compact', description: 'Ideal for long work history' },
  { id: 'professional', name: 'Professional', description: 'Standard ATS-optimized layout' },
];

export const ACCENT_COLORS = [
  { name: 'Default', value: '#2563eb' },
  { name: 'Slate', value: '#334155' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Rose', value: '#e11d48' },
  { name: 'Violet', value: '#7c3aed' },
  { name: 'Amber', value: '#d97706' },
];

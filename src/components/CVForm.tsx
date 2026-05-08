/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CVData, Experience, Education, Certification, Skill, Language } from '../types';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Wrench, 
  Languages, 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  Globe,
  Mail,
  Phone,
  MapPin,
  Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { SkillSuggester } from './SkillSuggester';
import { Suggestion } from '../types';

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const FormSection: React.FC<SectionProps> = ({ title, icon, isOpen, onToggle, children }) => (
  <div className="mb-4 border rounded-xl overflow-hidden bg-white shadow-sm">
    <button
      onClick={onToggle}
      className={cn(
        "w-full flex items-center justify-between p-4 text-left transition-colors",
        isOpen ? "bg-slate-50 border-b" : "hover:bg-slate-50"
      )}
    >
      <div className="flex items-center gap-3">
        <div className={cn("p-2 rounded-lg", isOpen ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500")}>
          {icon}
        </div>
        <span className="font-semibold text-slate-700">{title}</span>
      </div>
      {isOpen ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="p-4 space-y-4">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

interface CVFormProps {
  data: CVData;
  updatePersonalInfo: (info: Partial<CVData['personalInfo']>) => void;
  updateExperiences: (experiences: CVData['experiences']) => void;
  updateEducation: (education: CVData['education']) => void;
  updateCertifications: (certifications: CVData['certifications']) => void;
  updateSkills: (skills: CVData['skills']) => void;
  updateLanguages: (languages: CVData['languages']) => void;
  suggestions: Suggestion[];
  onSuggestionsUpdate: (suggestions: Suggestion[]) => void;
}

export const CVForm: React.FC<CVFormProps> = ({
  data,
  updatePersonalInfo,
  updateExperiences,
  updateEducation,
  updateCertifications,
  updateSkills,
  updateLanguages,
  suggestions,
  onSuggestionsUpdate,
}) => {
  const [openSection, setOpenSection] = useState<string | null>('personal');

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo({ [name]: value });
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Math.random().toString(36).substr(2, 9),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    updateExperiences([newExp, ...data.experiences]);
  };

  const updateExperience = (id: string, updates: Partial<Experience>) => {
    updateExperiences(data.experiences.map(exp => exp.id === id ? { ...exp, ...updates } : exp));
  };

  const removeExperience = (id: string) => {
    updateExperiences(data.experiences.filter(exp => exp.id !== id));
  };

  // Repeat similar patterns for Education, Certs, etc.
  const addEducation = () => {
    const newEdu: Education = {
      id: Math.random().toString(36).substr(2, 9),
      school: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    updateEducation([newEdu, ...data.education]);
  };

  const addSkill = () => {
    const newSkill: Skill = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      level: 3,
    };
    updateSkills([...data.skills, newSkill]);
  };

  const addLanguage = () => {
    const newLang: Language = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      level: 'Professional',
    };
    updateLanguages([...data.languages, newLang]);
  };

  return (
    <div className="pb-10">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Content Builder</p>
      
      {/* Personal Info */}
      <FormSection
        title="Personal Information"
        icon={<User size={18} />}
        isOpen={openSection === 'personal'}
        onToggle={() => toggleSection('personal')}
      >
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={data.personalInfo.fullName}
              onChange={handlePersonalInfoChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              placeholder="Alex Johnson"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Job Title</label>
            <input
              type="text"
              name="jobTitle"
              value={data.personalInfo.jobTitle}
              onChange={handlePersonalInfoChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              placeholder="Senior Software Engineer"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={data.personalInfo.email}
                onChange={handlePersonalInfoChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="alex@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={data.personalInfo.phone}
                onChange={handlePersonalInfoChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Website</label>
              <input
                type="text"
                name="website"
                value={data.personalInfo.website}
                onChange={handlePersonalInfoChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="portfolio.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">LinkedIn</label>
              <input
                type="text"
                name="linkedin"
                value={data.personalInfo.linkedin}
                onChange={handlePersonalInfoChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="linkedin.com/in/user"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">GitHub</label>
              <input
                type="text"
                name="github"
                value={data.personalInfo.github}
                onChange={handlePersonalInfoChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="github.com/user"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Twitter</label>
              <input
                type="text"
                name="twitter"
                value={data.personalInfo.twitter}
                onChange={handlePersonalInfoChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="twitter.com/user"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={data.personalInfo.location}
              onChange={handlePersonalInfoChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              placeholder="City, State"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Professional Summary</label>
            <textarea
              name="summary"
              value={data.personalInfo.summary}
              onChange={handlePersonalInfoChange}
              rows={4}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all resize-none"
              placeholder="Tell your professional story..."
            />
          </div>
        </div>
      </FormSection>

      {/* Experience */}
      <FormSection
        title="Experience"
        icon={<Briefcase size={18} />}
        isOpen={openSection === 'experience'}
        onToggle={() => toggleSection('experience')}
      >
        <div className="space-y-6">
          {data.experiences.map((exp) => (
            <div key={exp.id} className="p-4 border rounded-lg bg-slate-50 group relative">
              <button
                onClick={() => removeExperience(exp.id)}
                className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Job Position"
                  value={exp.position}
                  onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                  className="w-full bg-transparent font-bold text-slate-700 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                  className="w-full bg-transparent text-sm text-slate-600 focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="month"
                    value={exp.startDate}
                    onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                    className="bg-transparent text-xs text-slate-500 focus:outline-none"
                  />
                  {!exp.current && (
                    <input
                      type="month"
                      value={exp.endDate}
                      onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                      className="bg-transparent text-xs text-slate-500 focus:outline-none"
                    />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`current-${exp.id}`}
                    checked={exp.current}
                    onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor={`current-${exp.id}`} className="text-xs text-slate-500">I currently work here</label>
                </div>
                <textarea
                  placeholder="Key Responsibilities & Achievements (use bullet points)"
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                  rows={3}
                  className="w-full bg-transparent text-sm text-slate-600 focus:outline-none resize-none"
                />
              </div>
            </div>
          ))}
          <button
            onClick={addExperience}
            className="w-full py-3 border-2 border-dashed rounded-xl text-slate-400 hover:text-blue-600 hover:border-blue-200 flex items-center justify-center gap-2 transition-all font-medium"
          >
            <Plus size={18} /> Add Experience
          </button>
        </div>
      </FormSection>

      {/* Education */}
      <FormSection
        title="Education"
        icon={<GraduationCap size={18} />}
        isOpen={openSection === 'education'}
        onToggle={() => toggleSection('education')}
      >
        <div className="space-y-6">
          {data.education.map((edu) => (
            <div key={edu.id} className="p-4 border rounded-lg bg-slate-50 group relative">
              <button
                onClick={() => updateEducation(data.education.filter(e => e.id !== edu.id))}
                className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Degree / Certificate"
                  value={edu.degree}
                  onChange={(e) => updateEducation(data.education.map(ed => ed.id === edu.id ? { ...ed, degree: e.target.value } : ed))}
                  className="w-full bg-transparent font-bold text-slate-700 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="School / University"
                  value={edu.school}
                  onChange={(e) => updateEducation(data.education.map(ed => ed.id === edu.id ? { ...ed, school: e.target.value } : ed))}
                  className="w-full bg-transparent text-sm text-slate-600 focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="month"
                    value={edu.startDate}
                    onChange={(e) => updateEducation(data.education.map(ed => ed.id === edu.id ? { ...ed, startDate: e.target.value } : ed))}
                    className="bg-transparent text-xs text-slate-500 focus:outline-none"
                  />
                  {!edu.current && (
                    <input
                      type="month"
                      value={edu.endDate}
                      onChange={(e) => updateEducation(data.education.map(ed => ed.id === edu.id ? { ...ed, endDate: e.target.value } : ed))}
                      className="bg-transparent text-xs text-slate-500 focus:outline-none"
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={addEducation}
            className="w-full py-3 border-2 border-dashed rounded-xl text-slate-400 hover:text-blue-600 hover:border-blue-200 flex items-center justify-center gap-2 transition-all font-medium"
          >
            <Plus size={18} /> Add Education
          </button>
        </div>
      </FormSection>

      {/* Skills */}
      <FormSection
        title="Skills"
        icon={<Wrench size={18} />}
        isOpen={openSection === 'skills'}
        onToggle={() => toggleSection('skills')}
      >
        <SkillSuggester 
          onAddSkill={(name) => updateSkills([...data.skills, { id: Math.random().toString(36).substr(2, 9), name, level: 3 }])}
          existingSkills={data.skills}
          suggestions={suggestions}
          onSuggestionsUpdate={onSuggestionsUpdate}
        />
        <div className="grid grid-cols-1 gap-2">
          {data.skills.map((skill) => (
            <div key={skill.id} className="flex items-center gap-2 group">
              <input
                type="text"
                placeholder="Skill name"
                value={skill.name}
                onChange={(e) => updateSkills(data.skills.map(s => s.id === skill.id ? { ...s, name: e.target.value } : s))}
                className="flex-1 px-3 py-1.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <select
                value={skill.level}
                onChange={(e) => updateSkills(data.skills.map(s => s.id === skill.id ? { ...s, level: parseInt(e.target.value) } : s))}
                className="w-24 px-2 py-1.5 border rounded-lg text-xs"
              >
                <option value={1}>Novice</option>
                <option value={2}>Beginner</option>
                <option value={3}>Skillful</option>
                <option value={4}>Experienced</option>
                <option value={5}>Expert</option>
              </select>
              <button
                onClick={() => updateSkills(data.skills.filter(s => s.id !== skill.id))}
                className="p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button
            onClick={addSkill}
            className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
          >
            <Plus size={14} /> Add Skill
          </button>
        </div>
      </FormSection>

      {/* Languages */}
      <FormSection
        title="Languages"
        icon={<Languages size={18} />}
        isOpen={openSection === 'languages'}
        onToggle={() => toggleSection('languages')}
      >
         <div className="grid grid-cols-1 gap-2">
          {data.languages.map((lang) => (
            <div key={lang.id} className="flex items-center gap-2 group">
              <input
                type="text"
                placeholder="Language"
                value={lang.name}
                onChange={(e) => updateLanguages(data.languages.map(l => l.id === lang.id ? { ...l, name: e.target.value } : l))}
                className="flex-1 px-3 py-1.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Level (e.g. Native)"
                value={lang.level}
                onChange={(e) => updateLanguages(data.languages.map(l => l.id === lang.id ? { ...l, level: e.target.value } : l))}
                className="w-32 px-3 py-1.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <button
                onClick={() => updateLanguages(data.languages.filter(l => l.id !== lang.id))}
                className="p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button
            onClick={addLanguage}
            className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
          >
            <Plus size={14} /> Add Language
          </button>
        </div>
      </FormSection>

      {/* Certifications */}
      <FormSection
        title="Certifications"
        icon={<Award size={18} />}
        isOpen={openSection === 'certifications'}
        onToggle={() => toggleSection('certifications')}
      >
        <div className="space-y-4">
          {data.certifications.map((cert) => (
            <div key={cert.id} className="p-4 border rounded-lg bg-slate-50 group relative space-y-2">
               <button
                onClick={() => updateCertifications(data.certifications.filter(c => c.id !== cert.id))}
                className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
              <input
                type="text"
                placeholder="Certification Name"
                value={cert.name}
                onChange={(e) => updateCertifications(data.certifications.map(c => c.id === cert.id ? { ...c, name: e.target.value } : c))}
                className="w-full bg-transparent font-bold text-slate-700 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Issuer"
                value={cert.issuer}
                onChange={(e) => updateCertifications(data.certifications.map(c => c.id === cert.id ? { ...c, issuer: e.target.value } : c))}
                className="w-full bg-transparent text-sm text-slate-600 focus:outline-none"
              />
            </div>
          ))}
          <button
            onClick={() => updateCertifications([...data.certifications, { id: Math.random().toString(36).substr(2, 9), name: '', issuer: '', date: '' }])}
            className="w-full py-3 border-2 border-dashed rounded-xl text-slate-400 hover:text-blue-600 hover:border-blue-200 flex items-center justify-center gap-2 transition-all font-medium"
          >
            <Plus size={18} /> Add Certification
          </button>
        </div>
      </FormSection>
    </div>
  );
};

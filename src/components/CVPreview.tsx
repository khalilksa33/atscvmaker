/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CVData, TemplateId } from '../types';
import { cn } from '../lib/utils';
import { Mail, Phone, MapPin, Globe, Linkedin, Github, Twitter, ExternalLink } from 'lucide-react';

interface CVPreviewProps {
  data: CVData;
  templateId: TemplateId;
  accentColor: string;
}

export const CVPreview: React.FC<CVPreviewProps> = ({ data, templateId, accentColor }) => {
  const { personalInfo, experiences, education, certifications, skills, languages } = data;

  const renderSectionTitle = (title: string) => {
    switch (templateId) {
      case 'modern':
      case 'professional':
        return (
          <div className="flex items-center gap-2 mb-3">
            <h3 className="font-bold uppercase tracking-wider text-sm" style={{ color: accentColor }}>{title}</h3>
            <div className="flex-1 h-[1px] bg-slate-200"></div>
          </div>
        );
      case 'corporate':
      case 'tech':
        return (
          <div className="mb-4">
             <h3 className="font-black uppercase italic text-xs tracking-widest px-2 border-l-4" style={{ color: accentColor, borderColor: accentColor }}>{title}</h3>
          </div>
        );
      case 'minimal':
      case 'compact':
        return (
          <h3 className="font-medium text-slate-400 uppercase tracking-widest text-[10px] mb-2">{title}</h3>
        );
      case 'classic':
      case 'executive':
      case 'elegant':
        return (
          <div className="border-b border-slate-300 mb-4 pb-1">
             <h3 className="font-serif font-bold uppercase text-center tracking-[0.2em] text-[11px] text-slate-700">{title}</h3>
          </div>
        );
      case 'bold':
      case 'creative':
        return (
          <div className="mb-4 bg-slate-900 px-3 py-1 flex items-center skew-x-[-10deg]">
             <h3 className="font-bold text-white uppercase tracking-tighter text-sm skew-x-[10deg]">{title}</h3>
          </div>
        );
      case 'sidebar':
        return (
          <h3 className="font-bold uppercase tracking-widest text-[11px] mb-4 pb-2 border-b" style={{ color: accentColor, borderBottomColor: accentColor + '30' }}>{title}</h3>
        );
      default:
        return (
          <h3 className="font-bold text-lg mb-3" style={{ color: accentColor }}>{title}</h3>
        );
    }
  };

  const renderPersonalHeader = () => {
    switch (templateId) {
      case 'classic':
      case 'executive':
      case 'elegant':
        return (
          <div className="text-center mb-10 border-b pb-8 font-serif">
            <h1 className="text-4xl font-bold uppercase tracking-widest mb-2 text-slate-900">{personalInfo.fullName}</h1>
            <p className="text-sm text-slate-500 mb-6 italic tracking-wider">{personalInfo.jobTitle}</p>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[10px] text-slate-500 uppercase tracking-widest">
              {personalInfo.email && <span className="flex items-center gap-1"><Mail size={10}/> {personalInfo.email}</span>}
              {personalInfo.phone && <span className="flex items-center gap-1"><Phone size={10}/> {personalInfo.phone}</span>}
              {personalInfo.location && <span className="flex items-center gap-1"><MapPin size={10}/> {personalInfo.location}</span>}
              {personalInfo.linkedin && <span className="flex items-center gap-1"><Linkedin size={10}/> {personalInfo.linkedin}</span>}
              {personalInfo.github && <span className="flex items-center gap-1"><Github size={10}/> {personalInfo.github}</span>}
              {personalInfo.twitter && <span className="flex items-center gap-1"><Twitter size={10}/> {personalInfo.twitter}</span>}
            </div>
          </div>
        );
      case 'modern':
      case 'professional':
        return (
          <div className="mb-8 flex justify-between items-start">
            <div className="max-w-[70%]">
              <h1 className="text-4xl font-black tracking-tighter uppercase leading-none mb-2" style={{ color: accentColor }}>
                {personalInfo.fullName.split(' ').map((n, i) => (
                  <span key={i} className={i === 1 ? 'opacity-70' : ''}>{n} </span>
                ))}
              </h1>
              <p className="text-lg font-bold text-slate-500 uppercase tracking-widest">{personalInfo.jobTitle}</p>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed font-medium">{personalInfo.summary}</p>
            </div>
            <div className="flex flex-col gap-2 items-end pt-2">
               {[
                 { icon: <Mail size={12}/>, val: personalInfo.email },
                 { icon: <Phone size={12}/>, val: personalInfo.phone },
                 { icon: <MapPin size={12}/>, val: personalInfo.location },
                 { icon: <Linkedin size={12}/>, val: personalInfo.linkedin },
                 { icon: <Github size={12}/>, val: personalInfo.github },
                 { icon: <Twitter size={12}/>, val: personalInfo.twitter },
               ].filter(i => i.val).map((item, i) => (
                 <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span>{item.val}</span>
                    <div className="w-5 h-5 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                      {item.icon}
                    </div>
                 </div>
               ))}
            </div>
          </div>
        );
      case 'minimal':
      case 'compact':
        return (
          <div className="mb-10">
            <h1 className="text-4xl font-light tracking-tight text-slate-900 mb-1">{personalInfo.fullName}</h1>
            <p className="text-sm font-medium text-slate-400 mb-6 uppercase tracking-widest">{personalInfo.jobTitle}</p>
            <div className="flex gap-6 text-[9px] uppercase tracking-widest text-slate-400 mb-8 font-bold">
              <span>{personalInfo.email}</span>
              <span>{personalInfo.phone}</span>
              <span>{personalInfo.location}</span>
              {personalInfo.github && <span>{personalInfo.github}</span>}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-2xl font-medium">{personalInfo.summary}</p>
          </div>
        );
      case 'sidebar':
        return (
          <div className="mb-12" style={{ color: accentColor }}>
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-1">{personalInfo.fullName}</h1>
            <div className="w-12 h-1 bg-current mb-4"></div>
            <p className="text-lg font-bold tracking-widest uppercase opacity-70">{personalInfo.jobTitle}</p>
          </div>
        );
      case 'creative':
      case 'tech':
        return (
          <div className="mb-10 p-10 bg-slate-900 text-white rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
            <h1 className="text-4xl font-black mb-1 uppercase tracking-tight">{personalInfo.fullName}</h1>
            <p className="text-xl font-bold text-blue-400 mb-6">{personalInfo.jobTitle}</p>
            <div className="grid grid-cols-2 gap-4 text-xs opacity-70 font-medium">
              <span className="flex items-center gap-2"><Mail size={12}/> {personalInfo.email}</span>
              <span className="flex items-center gap-2"><Phone size={12}/> {personalInfo.phone}</span>
              <span className="flex items-center gap-2"><MapPin size={12}/> {personalInfo.location}</span>
              <span className="flex items-center gap-2"><Linkedin size={12}/> {personalInfo.linkedin}</span>
              {personalInfo.github && <span className="flex items-center gap-2"><Github size={12}/> {personalInfo.github}</span>}
              {personalInfo.twitter && <span className="flex items-center gap-2"><Twitter size={12}/> {personalInfo.twitter}</span>}
            </div>
          </div>
        );
      case 'corporate':
        return (
          <div className="mb-10 text-center border-b-2 pb-8">
            <h1 className="text-4xl font-serif font-black uppercase tracking-widest text-slate-900 mb-2">{personalInfo.fullName}</h1>
            <p className="text-lg font-bold text-slate-500 uppercase tracking-[0.2em] mb-6">{personalInfo.jobTitle}</p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-bold text-slate-600 uppercase tracking-wider">
               <span className="flex items-center gap-1.5"><Mail size={12}/> {personalInfo.email}</span>
               <span className="flex items-center gap-1.5"><Phone size={12}/> {personalInfo.phone}</span>
               <span className="flex items-center gap-1.5"><MapPin size={12}/> {personalInfo.location}</span>
               {personalInfo.linkedin && <span className="flex items-center gap-1.5"><Linkedin size={12}/> {personalInfo.linkedin}</span>}
            </div>
          </div>
        );
      case 'bold':
        return (
          <div className="flex mb-10 border-4 border-slate-900">
            <div className="bg-slate-900 text-white p-8 flex-1">
              <h1 className="text-5xl font-black uppercase tracking-tighter leading-none mb-2">{personalInfo.fullName}</h1>
              <p className="text-xl font-bold opacity-60 tracking-widest uppercase">{personalInfo.jobTitle}</p>
            </div>
            <div className="p-8 flex flex-col justify-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider">
              <span>{personalInfo.email}</span>
              <span>{personalInfo.phone}</span>
              <span>{personalInfo.location}</span>
            </div>
          </div>
        );
      default:
        return (
          <div className="mb-8 p-8 flex flex-col items-center justify-center bg-slate-800 text-white rounded-lg">
            <h1 className="text-4xl font-bold mb-2 uppercase tracking-wide">{personalInfo.fullName}</h1>
            <p className="text-xl font-medium opacity-80 mb-6">{personalInfo.jobTitle}</p>
            <div className="flex gap-6 text-sm opacity-70">
              <span>{personalInfo.email}</span>
              <span>{personalInfo.phone}</span>
              <span>{personalInfo.location}</span>
            </div>
          </div>
        );
    }
  };

  const renderContent = () => {
    const mainContent = (
      <div className="flex-1 space-y-8">
        {/* Experience */}
        {experiences.length > 0 && (
          <section>
            {renderSectionTitle('Work Experience')}
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-blue-600/30 before:rounded-full">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-slate-800">{exp.position}</h4>
                    <span className="text-xs font-bold text-slate-400 uppercase">
                      {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-500 mb-2 italic">{exp.company}, {exp.location}</p>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            {renderSectionTitle('Education')}
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-blue-600/30 before:rounded-full">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-slate-800">{edu.degree}</h4>
                    <span className="text-xs font-bold text-slate-400 uppercase">
                      {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-500">{edu.school}</p>
                  {edu.description && <p className="text-sm text-slate-600 mt-1">{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <section>
            {renderSectionTitle('Certifications')}
            <div className="grid grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <div key={cert.id} className="p-3 border rounded-lg bg-slate-50/50">
                   <h4 className="font-bold text-sm text-slate-800">{cert.name}</h4>
                   <p className="text-xs text-slate-500">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );

    const sidebarContent = (
      <div className={cn(
        "w-[260px] flex-shrink-0 space-y-8",
        templateId === 'sidebar' ? "border-r pr-8" : ""
      )}>
        {/* Skills */}
        {skills.length > 0 && (
          <section>
            {renderSectionTitle('Skills')}
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill.id} className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <section>
            {renderSectionTitle('Languages')}
            <div className="space-y-2">
              {languages.map(lang => (
                <div key={lang.id} className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700">{lang.name}</span>
                  <span className="text-slate-400 italic">{lang.level}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );

    if (templateId === 'sidebar') {
      return (
        <div className="flex gap-10">
          {sidebarContent}
          {mainContent}
        </div>
      );
    }

    return (
      <div className="space-y-10">
        {mainContent}
        <div className="grid grid-cols-2 gap-10 border-t pt-8">
           {skills.length > 0 && (
              <section>
                {renderSectionTitle('Skills')}
                <div className="flex flex-wrap gap-2">
                  {skills.map(skill => (
                    <span key={skill.id} className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </section>
           )}
           {languages.length > 0 && (
             <section>
               {renderSectionTitle('Languages')}
               <div className="space-y-2 text-sm">
                  {languages.map(lang => (
                    <div key={lang.id} className="flex justify-between border-b border-dotted pb-1">
                       <span className="font-bold text-slate-600">{lang.name}</span>
                       <span className="text-slate-400">{lang.level}</span>
                    </div>
                  ))}
               </div>
             </section>
           )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white shadow-2xl mx-auto p-4 sm:p-12 min-h-[1100px] border relative overflow-hidden w-full" id="cv-preview-container">
      {renderPersonalHeader()}
      {renderContent()}
      
      {/* Footer / Watermark */}
      <div className="absolute bottom-4 left-0 right-0 text-center opacity-20 text-[8px] pointer-events-none uppercase tracking-widest font-bold">
        Professional CV Created via ATS CV PRO
      </div>
    </div>
  );
};

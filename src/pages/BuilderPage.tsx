/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useCVData } from '../hooks/useCVData';
import { CVForm } from '../components/CVForm';
import { CVPreview } from '../components/CVPreview';
import { TemplateSelector } from '../components/TemplateSelector';
import { DownloadHeader } from '../components/DownloadHeader';
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { ChevronRight, ChevronLeft, Eye, Edit3 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const BuilderPage = () => {
  const {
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
  } = useCVData();

  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // PayPal Client ID from environment variables
  const initialOptions = {
    clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || "test",
    currency: "USD",
    intent: "capture",
  };

  return (
    <PayPalScriptProvider options={initialOptions}>
      <div className="flex h-[calc(100vh-64px)] bg-[#f8f9fa] overflow-hidden font-sans text-slate-900">
        {/* Mobile Navbar Overlay for Tabs */}
        <div className="sm:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t z-50 flex items-center justify-around px-4">
          <button
            onClick={() => setActiveTab('edit')}
            className={cn(
              "flex flex-col items-center gap-1 text-[10px] font-bold uppercase tracking-widest",
              activeTab === 'edit' ? "text-blue-600" : "text-slate-400"
            )}
          >
            <Edit3 size={20} />
            Edit
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={cn(
              "flex flex-col items-center gap-1 text-[10px] font-bold uppercase tracking-widest",
              activeTab === 'preview' ? "text-blue-600" : "text-slate-400"
            )}
          >
            <Eye size={20} />
            Preview
          </button>
        </div>

        {/* Sidebar / Form Section */}
        <motion.aside
          initial={false}
          animate={{
            width: isSidebarOpen ? (window.innerWidth < 1024 ? '350px' : '450px') : '0px',
            opacity: isSidebarOpen ? 1 : 0
          }}
          className={cn(
            "h-full bg-white border-r flex-shrink-0 flex flex-col z-40 relative",
            "sm:relative fixed inset-y-0 left-0",
            activeTab === 'edit' ? "translate-x-0 w-full md:w-[450px]" : "-translate-x-full lg:translate-x-0"
          )}
        >
          <div className="p-6 border-b flex items-center justify-between bg-white sticky top-0 z-10 shrink-0">
            <h2 className="font-bold text-sm uppercase tracking-widest text-slate-400">CV Editor</h2>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="sm:flex hidden p-2 hover:bg-slate-100 rounded-full text-slate-500"
            >
              <ChevronLeft size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pb-24 sm:pb-6">
            <CVForm
              data={cvData}
              updatePersonalInfo={updatePersonalInfo}
              updateExperiences={updateExperiences}
              updateEducation={updateEducation}
              updateCertifications={updateCertifications}
              updateSkills={updateSkills}
              updateLanguages={updateLanguages}
              suggestions={suggestions}
              onSuggestionsUpdate={setSuggestions}
            />
          </div>
        </motion.aside>

        {/* Floating Sidebar Toggle (Desktop) */}
        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="sm:flex hidden absolute bottom-8 left-8 z-50 w-12 h-12 bg-white border shadow-lg rounded-full items-center justify-center text-slate-600 hover:text-blue-600 hover:scale-110 transition-all font-bold"
          >
            <ChevronRight size={24} />
          </button>
        )}

        {/* Main Preview Area */}
        <main className={cn(
          "flex-1 flex flex-col h-full bg-slate-50 relative min-w-0 overflow-hidden",
          activeTab === 'preview' ? "flex" : "hidden sm:flex"
        )}>
          {/* Top Control Bar */}
          <header className="h-20 bg-white border-b px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shrink-0">
            <div className="flex items-center gap-4 sm:gap-8 h-full overflow-x-auto no-scrollbar">
              <TemplateSelector
                currentId={templateId}
                currentAccent={accentColor}
                onSelect={setTemplateId}
                onAccentSelect={setAccentColor}
              />
            </div>
            <div className="shrink-0 scale-90 sm:scale-100 origin-right">
              <DownloadHeader cvData={cvData} templateId={templateId} accentColor={accentColor} />
            </div>
          </header>

          {/* Preview Container */}
          <div className="flex-1 overflow-y-auto bg-slate-200/50 p-4 sm:p-8 lg:p-12 custom-scrollbar flex justify-center items-start">
            <div className="w-full max-w-[850px] shadow-2xl bg-white mb-24">
              <CVPreview data={cvData} templateId={templateId} accentColor={accentColor} />
            </div>
          </div>
        </main>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </PayPalScriptProvider>
  );
};

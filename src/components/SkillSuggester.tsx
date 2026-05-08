/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Loader2, Plus, Search, BrainCircuit } from 'lucide-react';
import { getSkillSuggestions } from '../services/geminiService';
import { Suggestion, Skill } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface SkillSuggesterProps {
  onAddSkill: (skillName: string) => void;
  existingSkills: Skill[];
  suggestions: Suggestion[];
  onSuggestionsUpdate: (suggestions: Suggestion[]) => void;
}

export const SkillSuggester: React.FC<SkillSuggesterProps> = ({ 
  onAddSkill, 
  existingSkills,
  suggestions,
  onSuggestionsUpdate
}) => {
  const [jobTitle, setJobTitle] = useState('');
  const [industry, setIndustry] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFetchSuggestions = async () => {
    if (!jobTitle) return;
    setIsLoading(true);
    const newSuggestions = await getSkillSuggestions(jobTitle, industry || jobTitle);
    onSuggestionsUpdate(newSuggestions);
    setIsLoading(false);
  };

  const isSkillAdded = (name: string) => {
    return existingSkills.some(s => s.name.toLowerCase() === name.toLowerCase());
  };

  const categories = Array.from(new Set(suggestions.map(s => s.category))).filter(Boolean);

  return (
    <div className="bg-slate-50 rounded-xl p-4 border border-blue-100 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg">
          <BrainCircuit size={18} />
        </div>
        <h3 className="font-bold text-slate-800 text-sm">AI Skill Assistant</h3>
      </div>

      <div className="space-y-3 mb-4">
        <div className="grid grid-cols-1 gap-2">
          <input
            type="text"
            placeholder="Target Job Title (e.g. Frontend Engineer)"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
          />
          <input
            type="text"
            placeholder="Industry (Optional)"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
          />
        </div>
        <button
          onClick={handleFetchSuggestions}
          disabled={isLoading || !jobTitle}
          className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
          {isLoading ? 'Analyzing Keywords...' : 'Get ATS Keywords'}
        </button>
      </div>

      <AnimatePresence>
        {suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 pt-2 overflow-hidden"
          >
            {categories.map((category) => (
              <div key={category}>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {suggestions
                    .filter(s => s.category === category)
                    .map((suggestion) => {
                      const added = isSkillAdded(suggestion.name);
                      return (
                        <button
                          key={suggestion.id}
                          onClick={() => !added && onAddSkill(suggestion.name)}
                          disabled={added}
                          className={cn(
                            "px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all border",
                            added 
                              ? "bg-green-50 text-green-600 border-green-100 cursor-default" 
                              : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600"
                          )}
                        >
                          {added ? <Plus size={12} className="rotate-45" /> : <Plus size={12} />}
                          {suggestion.name}
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {suggestions.length === 0 && !isLoading && (
        <div className="text-center py-4 border-2 border-dashed border-slate-200 rounded-xl">
          <p className="text-xs text-slate-400 font-medium">Enter a title to discover powerful<br/>ATS keywords for your CV.</p>
        </div>
      )}
    </div>
  );
};

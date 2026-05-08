/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TemplateId } from '../types';
import { TEMPLATES, ACCENT_COLORS } from '../constants';
import { cn } from '../lib/utils';
import { Check, Palette, Layout } from 'lucide-react';
import { motion } from 'motion/react';

interface TemplateSelectorProps {
  currentId: TemplateId;
  currentAccent: string;
  onSelect: (id: TemplateId) => void;
  onAccentSelect: (color: string) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ 
  currentId, 
  currentAccent, 
  onSelect, 
  onAccentSelect 
}) => {
  return (
    <div className="flex items-center gap-6 h-full">
      {/* Template Dropdown/Scroll */}
      <div className="flex items-center gap-2">
        <Layout size={18} className="text-slate-400" />
        <select
          value={currentId}
          onChange={(e) => onSelect(e.target.value as TemplateId)}
          className="bg-transparent font-bold text-slate-700 focus:outline-none cursor-pointer hover:text-blue-600 transition-colors"
        >
          {TEMPLATES.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      <div className="w-[1px] h-8 bg-slate-200 lg:block hidden"></div>

      {/* Accent Colors */}
      <div className="sm:flex hidden items-center gap-3">
        <Palette size={18} className="text-slate-400" />
        <div className="flex gap-2">
          {ACCENT_COLORS.map((color) => (
            <button
              key={color.value}
              onClick={() => onAccentSelect(color.value)}
              className={cn(
                "w-6 h-6 rounded-full border-2 transition-all hover:scale-125",
                currentAccent === color.value ? "border-slate-400 scale-110" : "border-transparent"
              )}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

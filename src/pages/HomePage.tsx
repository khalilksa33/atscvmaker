/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Layout, 
  Search,
  Users,
  FileSearch,
  Check,
  X
} from 'lucide-react';

export const HomePage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-400 to-transparent blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-blue-100">
              <Sparkles size={14} /> New: AI Skill Optimization
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8 leading-[1.05]">
              Pass the ATS. <br/>
              <span className="text-blue-600">Land the Interview.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
              Build a professional, high-impact CV that recruiters love and ATS systems can actually read. 
              Now with <span className="text-blue-600 font-bold">PWA Offline Access</span> and AI optimization.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/builder"
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Create Your CV Now <ArrowRight size={20} />
              </Link>
              <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                <Users size={18} /> Over 2,000 resumes built today
              </div>
            </div>
          </motion.div>

          {/* Social Proof / Trusted By */}
          <div className="mt-20 opacity-40 grayscale flex flex-wrap justify-center gap-8 md:gap-16 items-center">
             <span className="text-xl font-black italic">GOOGLE</span>
             <span className="text-xl font-black italic">AMAZON</span>
             <span className="text-xl font-black italic">MICROSOFT</span>
             <span className="text-xl font-black italic">APPLE</span>
             <span className="text-xl font-black italic">META</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-4">Why ATS CV PRO is Different</h2>
            <p className="text-slate-500">Most resume builders focus on "pretty" designs. We focus on getting you hired.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<FileSearch className="text-blue-600" />}
              title="ATS-Proof Parsing"
              description="Our templates are rigorously tested against top ATS software to ensure your data is extracted perfectly every time."
            />
            <FeatureCard 
              icon={<Zap className="text-amber-500" />}
              title="AI Skill Suggester"
              description="Powered by Gemini, our AI analyzes your job title and suggests high-impact keywords that increase your match score."
            />
            <FeatureCard 
              icon={<Layout className="text-indigo-600" />}
              title="Professional Layouts"
              description="Crafted by senior recruiters to highlight your achievements. No more messy columns or unreadable fonts."
            />
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-white overflow-hidden relative">
             <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
             
             <h2 className="text-3xl md:text-5xl font-black mb-12 tracking-tight">The Reality of Job Hunting</h2>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div>
                 <h4 className="text-blue-400 font-bold mb-6 flex items-center gap-2">
                    <X className="text-red-500" /> "Pretty" Builders
                 </h4>
                 <ul className="space-y-4 text-slate-400 text-sm">
                   <li className="flex gap-3"><span>❌</span> Complex graphics confuse ATS scanners</li>
                   <li className="flex gap-3"><span>❌</span> Information is fragmented and hard to find</li>
                   <li className="flex gap-3"><span>❌</span> High rejection rates due to parsing errors</li>
                 </ul>
               </div>
               <div>
                 <h4 className="text-blue-400 font-bold mb-6 flex items-center gap-2">
                    <Check className="text-green-500" /> ATS CV PRO
                 </h4>
                 <ul className="space-y-4 text-slate-200 text-sm">
                   <li className="flex gap-3"><span>✅</span> Clean, standardized hierarchical structures</li>
                   <li className="flex gap-3"><span>✅</span> Optimized for keyword matching and density</li>
                   <li className="flex gap-3"><span>✅</span> Beautifully rendered PDF for human recruiters</li>
                 </ul>
               </div>
             </div>
             
             <div className="mt-16 text-center">
               <Link to="/builder" className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all">
                 Build Your ATS-Proof CV
               </Link>
             </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 border-t">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-slate-900 mb-6">Stop Sending Resumes Into a Black Hole.</h2>
          <p className="text-slate-500 mb-10 max-w-xl mx-auto">Build a resume that actually gets seen by human recruiters.</p>
          <div className="flex justify-center gap-8 items-center text-slate-300">
             <ShieldCheck size={48} />
             <Zap size={48} />
             <Layout size={48} />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
  </div>
);

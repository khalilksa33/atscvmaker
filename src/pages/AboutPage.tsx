/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Code2, 
  Cpu, 
  Layout, 
  Palette, 
  Zap, 
  Shield, 
  Globe, 
  CreditCard,
  Bot,
  CheckCircle2,
  ExternalLink,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

const TECH_SPECS = [
  { icon: <Cpu />, label: 'React 18+', value: 'Modern functional components with Vite' },
  { icon: <Palette />, label: 'Tailwind CSS 4.0', value: 'High-performance utility-first styling' },
  { icon: <Zap />, label: 'Framer Motion', value: 'Production-ready animations & transitions' },
  { icon: <Bot />, label: 'Gemini AI SDK', value: 'Smart skill suggestions & content optimization' },
  { icon: <CreditCard />, label: 'PayPal SDK', value: 'Integrated checkout for premium downloads' },
  { icon: <Shield />, label: 'ATS Optimized', value: 'Standardized parsing-friendly structures' },
  { icon: <Layout />, label: 'Responsive', value: 'Full mobile, tablet, and desktop support' },
  { icon: <Globe />, label: 'SEO Ready', value: 'Semantic HTML and optimized meta structures' },
];

const TEMPLATES = [
  { 
    id: 'modern', 
    name: 'The Modern Professional', 
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=600',
    description: 'Clean, minimalist design perfect for tech and creative roles.'
  },
  { 
    id: 'corporate', 
    name: 'Executive Corporate', 
    image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=600',
    description: 'Traditional, trust-building layout for finance and management.'
  },
  { 
    id: 'bold', 
    name: 'Bold Identity', 
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=600',
    description: 'High-contrast design that makes your name impossible to ignore.'
  },
  { 
    id: 'minimal', 
    name: 'Swiss Minimalist', 
    image: 'https://images.unsplash.com/photo-1554224155-169641357599?auto=format&fit=crop&q=80&w=600',
    description: 'Pure focus on content using world-class typography standards.'
  }
];

export const AboutPage = () => {
  // CONFIG: Put your CodeCanyon link here
  const CODE_CANYON_URL = "https://codecanyon.net/"; 

  return (
    <div className="bg-white min-h-screen">
      {/* Hero / Sale Header */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 blur-[120px] rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 blur-[120px] rounded-full -ml-48 -mb-48"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1 bg-blue-500 text-white rounded-full text-xs font-black uppercase tracking-[0.2em] mb-8">
              <ShoppingBag size={14} /> Full Source Code For Sale
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 italic">
              ATS CV PRO <br/>
              <span className="text-blue-400 not-italic">Engineered for Success.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-12">
              Own the complete source code of the world's most intuitive ATS-friendly CV builder. 
              Built with a high-performance tech stack and ready for deployment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href={CODE_CANYON_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-2xl flex items-center justify-center gap-3"
              >
                Buy Now on CodeCanyon <ExternalLink size={24} />
              </a>
              <Link
                to="/builder"
                className="px-10 py-5 border-2 border-slate-700 text-white rounded-2xl font-black text-xl hover:bg-slate-800 transition-all"
              >
                Live Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Specifications */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-16 items-start">
             <div className="md:w-1/3 sticky top-32">
                <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-6">Technical <br/>Specifications</h2>
                <p className="text-slate-500 mb-8">This app is built using the latest industry standards for speed, security, and scalability.</p>
                <div className="p-6 bg-white border border-slate-200 rounded-3xl">
                   <div className="flex items-center gap-3 text-blue-600 font-bold mb-4">
                      <Code2 /> Developer Friendly
                   </div>
                   <ul className="space-y-3 text-sm text-slate-600">
                      <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Clean Architecture</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> TypeScript Support</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Modular Component Design</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Easy Configuration</li>
                   </ul>
                </div>
             </div>
             
             <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {TECH_SPECS.map((spec, index) => (
                  <div key={index} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                      {spec.icon}
                    </div>
                    <h4 className="font-black text-slate-900 mb-2">{spec.label}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{spec.value}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Template Showcases */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Included Templates</h2>
            <p className="text-slate-500">Each template is hand-crafted to meet modern ATS standards.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {TEMPLATES.map((tpl) => (
              <motion.div 
                key={tpl.id}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="aspect-[4/5] bg-slate-100 rounded-[2rem] overflow-hidden border-8 border-slate-50 shadow-2xl transition-all group-hover:shadow-blue-200 mb-6">
                  <img src={tpl.image} alt={tpl.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                     <div className="text-white">
                        <p className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-2">Template Preview</p>
                        <h3 className="text-3xl font-black">{tpl.name}</h3>
                     </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{tpl.name}</h3>
                <p className="text-slate-500 text-sm">{tpl.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">Social Media Kit</h2>
          <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem] text-left relative group">
            <div className="absolute top-6 right-6">
               <button 
                onClick={() => {
                  navigator.clipboard.writeText(`🚀 Tired of your resume disappearing into the ATS black hole?\nI just found the ultimate tool: ATS CV PRO! 📄✨\nIt’s not just a builder; it’s an AI-powered success engine. \n✅ Real-time ATS parsing optimization\n✅ AI-driven skill suggestions\n✅ Professional layouts that recruiters actually read \n✅ Built for 2026 job market standards\nStop guessing and start getting interviews. Build your professional CV today! \n#CareerGoals #ResumeTips #ATSProof #JobSearch #Hired`);
                  alert('Copied to clipboard!');
                }}
                className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all font-bold text-xs flex items-center gap-2 shadow-sm cursor-pointer"
               >
                 <Sparkles size={14} className="text-blue-500" /> Copy Text
               </button>
            </div>
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
              <Sparkles size={16} className="text-blue-500" /> Suggested Instagram/LinkedIn Post
            </p>
            <div className="text-slate-600 leading-relaxed whitespace-pre-wrap font-mono text-sm max-h-[300px] overflow-y-auto pr-4">
{`🚀 Tired of your resume disappearing into the ATS black hole?
I just found the ultimate tool: ATS CV PRO! 📄✨
It’s not just a builder; it’s an AI-powered success engine. 

✅ Real-time ATS parsing optimization
✅ AI-driven skill suggestions
✅ Professional layouts that recruiters actually read 
✅ Built for 2026 job market standards

Stop guessing and start getting interviews. Build your professional CV today! 

#CareerGoals #ResumeTips #ATSProof #JobSearch #Hired`}
            </div>
          </div>
        </div>
      </section>

      {/* Sales Section */}
      <section className="py-24 border-t bg-slate-900 text-white">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter italic">Ready to Own Your SaaS?</h2>
            <p className="text-xl text-slate-400 mb-12">Don't waste months on development. Start with a production-grade foundation that's already optimized for conversions and ATS compatibility.</p>
            <div className="bg-slate-800 p-1 rounded-2xl flex flex-col sm:flex-row gap-4 mb-12">
               <div className="flex-1 p-8 text-left">
                  <p className="text-blue-400 font-bold text-sm uppercase tracking-widest mb-4">Included with purchase</p>
                  <ul className="space-y-4">
                     {['Complete Frontend Logic', 'All ATS Templates', 'AI Integration Ready', 'PayPal Payment Flow', 'Professional Landing Page', 'Comprehensive Blog System'].map((item, i) => (
                       <li key={i} className="flex items-center gap-3 text-slate-200">
                          <CheckCircle2 size={18} className="text-blue-500" /> {item}
                       </li>
                     ))}
                  </ul>
               </div>
               <div className="w-full sm:w-auto p-8 bg-blue-600 rounded-xl flex flex-col justify-center items-center gap-6">
                  <p className="text-sm font-bold uppercase tracking-widest text-blue-200">Limited Offer</p>
                  <div className="text-6xl font-black tracking-tighter">$49</div>
                  <a href={CODE_CANYON_URL} target="_blank" rel="noopener noreferrer" className="w-full px-8 py-4 bg-white text-blue-600 rounded-xl font-black hover:bg-slate-100 transition-all text-center">
                    Purchase License
                  </a>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

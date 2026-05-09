/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Github, Twitter, Linkedin, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
             <span className="font-black text-xl tracking-tight text-slate-800">ATS CV PRO</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/about" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">About</Link>
            <Link to="/contact" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Contact</Link>
            <Link to="/blog" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Blog</Link>
            <Link to="/builder" className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg">Build My CV</Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-slate-600">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b p-4 space-y-4"
          >
            <Link to="/about" onClick={() => setIsOpen(false)} className="block text-slate-600 font-medium">About</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-slate-600 font-medium">Contact</Link>
            <Link to="/blog" onClick={() => setIsOpen(false)} className="block text-slate-600 font-medium">Blog</Link>
            <Link to="/builder" onClick={() => setIsOpen(false)} className="block w-full text-center py-2 bg-blue-600 text-white rounded-lg font-bold">Build My CV</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
            <span className="font-black text-xl tracking-tight">ATS CV PRO</span>
          </div>
          <p className="text-sm">The world's most advanced ATS-friendly CV builder. Built for professionals, by professionals.</p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Product</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/builder" className="hover:text-white transition-colors">CV Builder</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About / Purchase</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
            <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/blog" className="hover:text-white transition-colors">ATS Guide</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Resume Tips</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Career Advice</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Connect</h4>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-all"><Twitter size={20} /></a>
            <a href="#" className="hover:text-white transition-all"><Github size={20} /></a>
            <a href="#" className="hover:text-white transition-all"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>&copy; {new Date().getFullYear()} ATS CV PRO. All rights reserved.</p>
        <Link to="/about" className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full font-bold hover:bg-blue-600/30 transition-all flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
          Full Source Code For Sale
        </Link>
      </div>
    </footer>
  );
};

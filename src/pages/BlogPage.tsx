/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, ArrowRight, ChevronRight, FileText } from 'lucide-react';

export const BLOG_POSTS = [
  {
    id: 1,
    slug: 'ultimate-ats-guide-2026',
    title: 'The Ultimate Guide to ATS-Friendly CVs in 2026',
    excerpt: 'Everything you need to know about how modern Applicant Tracking Systems work and how to beat them.',
    category: 'Guides',
    date: 'May 1, 2026',
    author: 'Sarah Chen',
    readTime: '12 min',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    slug: 'modern-templates-rejection',
    title: 'Why Your Modern CV Template Might Be Getting You Rejected',
    excerpt: 'Beautiful designs are great for humans, but can be a nightmare for computer scanners. Learn the balance.',
    category: 'Analysis',
    date: 'May 3, 2026',
    author: 'James Miller',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    slug: 'top-10-tech-keywords',
    title: 'Top 10 Keywords Recruiters Look for in Tech Resumes',
    excerpt: 'Our analysis of 10,000 job descriptions reveals the words that trigger the highest interview rates.',
    category: 'Keywords',
    date: 'May 5, 2026',
    author: 'Mark Thompson',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    slug: 'ai-optimized-resumes',
    title: 'How to Use AI to Optimize Your Resumes Without Losing Your Voice',
    excerpt: 'AI is a powerful tool, but over-using it can make your resume look robotic. Here is how to find the sweet spot.',
    category: 'AI Tips',
    date: 'May 7, 2026',
    author: 'Lara Croft',
    readTime: '10 min',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    slug: 'font-sizes-professional-resumes',
    title: 'The Best Font Sizes and Styles for Professional Resumes',
    excerpt: 'Readability is king. We break down the typography choices that make your resume stand out for the right reasons.',
    category: 'Design',
    date: 'Apr 28, 2026',
    author: 'David Wu',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 6,
    slug: 'one-page-resume-rule',
    title: 'Length vs. Content: Is the One-Page Resume Rule Still Relevant?',
    excerpt: 'Debunking the age-old myth: when it is okay to go to two pages and when you must stick to one.',
    category: 'Strategy',
    date: 'Apr 25, 2026',
    author: 'Emma Wilson',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1554224155-169641357599?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 7,
    slug: 'quantify-achievements',
    title: 'How to Quantify Your Achievements for Maximum Impact',
    excerpt: 'Stop saying what you did, and start showing what you achieved. The power of metrics on your CV.',
    category: 'Writing',
    date: 'Apr 22, 2026',
    author: 'Robert Fox',
    readTime: '9 min',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 8,
    slug: 'soft-skills-technical-resume',
    title: 'The Role of Soft Skills in a Technical Resume',
    excerpt: 'Everyone can code, but can you lead? How to weave leadership and communication into a technical CV.',
    category: 'Careers',
    date: 'Apr 20, 2026',
    author: 'Susan Rice',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1522071823991-b1ae5e6a3048?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 9,
    slug: 'cv-vs-linkedin',
    title: 'CV vs. LinkedIn: How to Synchronize Your Professional Brand',
    excerpt: 'Your online and offline identities should complement each other. Avoid these common discrepancies.',
    category: 'Branding',
    date: 'Apr 18, 2026',
    author: 'Tom Hardy',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 10,
    slug: 'common-resume-mistakes',
    title: 'Common Resume Mistakes That Cost You the Interview',
    excerpt: 'The silent killers: spellcheck errors, formatting bloopers, and logic gaps that drive recruiters crazy.',
    category: 'Warning',
    date: 'Apr 15, 2026',
    author: 'Angela Yu',
    readTime: '11 min',
    image: 'https://images.unsplash.com/photo-1588702547919-26089e690f9a?auto=format&fit=crop&q=80&w=800'
  }
];

export const BlogPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Blog Header */}
      <section className="bg-white border-b py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
           <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-4">ATS Career Insights</h1>
           <p className="text-slate-500 max-w-2xl mx-auto">Expert advice on resume building, ATS optimization, and landing your dream job at top-tier companies.</p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, index) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col h-full"
              >
                <div className="h-48 overflow-hidden relative">
                   <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105" />
                   <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-sm">{post.category}</span>
                   </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                   <div className="flex items-center gap-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">
                      <span className="flex items-center gap-1"><Calendar size={12}/> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12}/> {post.readTime}</span>
                   </div>
                   <h2 className="text-xl font-bold text-slate-900 mb-4 tracking-tight leading-snug line-clamp-2">
                     <Link to={`/blog/${post.slug}`} className="hover:text-blue-600 transition-colors">{post.title}</Link>
                   </h2>
                   <p className="text-sm text-slate-500 mb-6 line-clamp-3 leading-relaxed flex-1">
                     {post.excerpt}
                   </p>
                   <Link 
                    to={`/blog/${post.slug}`} 
                    className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm group"
                   >
                     Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                   </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

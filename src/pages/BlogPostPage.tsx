/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { BLOG_POSTS } from './BlogPage';
import { 
  ArrowLeft, 
  Share2, 
  Linkedin, 
  Twitter, 
  Github, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

// Simulated article content (Markdown)
const ARTICLE_TEMPLATE = `
## Why ATS Optimization Matters

In today's competitive job market, your resume isn't just being read by humans—it's being parsed by sophisticated algorithms. Over 98% of Fortune 500 companies use an **Applicant Tracking System (ATS)** to filter candidates before a recruiter ever sees them.

### Key Insights for 2026

1. **Hierarchy is King**: ATS systems read from top to bottom, left to right. Avoid using complex multi-column layouts that fracture your narrative.
2. **Standard Headers**: Stick to "Work Experience", "Education", and "Skills". Creative titles like "Where I have been" might confuse the parser.
3. **Keyword Density**: It's not about stuffing; it's about context. Use keywords within your achievement bullets to provide proof of competence.

> "A great resume is a bridge between who you are and who the company needs you to be."

---

### Actionable Steps You Can Take Now

* **Check your PDF**: If you can't highlight the text in your PDF, neither can the ATS. Avoid saving your resume as an image.
* **Quantify Everything**: Recruiters love numbers. "Increased efficiency" is good; "Increased efficiency by 40% over 6 months" is hireable.
* **Limit Graphics**: Icons for phone and mail are fine, but complex skill bars or progress charts often parse as junk text.

### Conclusion

Your resume is a marketing document, not a biography. Focus on the value you bring, use clean formatting, and let your achievements speak for themselves.
`;

export const BlogPostPage = () => {
  const { slug } = useParams();
  
  // In a real app we would find by slug, here we just show the post if it exists
  const post = [...BLOG_POSTS].find(p => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" />;
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <Link to="/blog" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 font-bold text-sm mb-12 transition-colors">
          <ArrowLeft size={18} /> Back to Blog
        </Link>
        
        <header className="mb-12">
          <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">
            {post.category}
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-8">
            {post.title}
          </h1>
          <div className="flex items-center justify-between py-8 border-y border-slate-100 mb-12">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">
                 {post.author.charAt(0)}
               </div>
               <div>
                 <p className="font-bold text-slate-900">{post.author}</p>
                 <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">{post.date} &bull; {post.readTime} read</p>
               </div>
            </div>
            <div className="flex gap-4 text-slate-400">
               <Twitter size={20} className="hover:text-blue-400 cursor-pointer transition-colors" />
               <Linkedin size={20} className="hover:text-blue-700 cursor-pointer transition-colors" />
               <Share2 size={20} className="hover:text-slate-600 cursor-pointer transition-colors" />
            </div>
          </div>
        </header>

        <div className="prose prose-slate lg:prose-xl max-w-none prose-headings:font-black prose-headings:tracking-tight prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-slate-50 prose-blockquote:p-6 prose-blockquote:rounded-r-xl">
           <ReactMarkdown>{`# ${post.title}\n\n${ARTICLE_TEMPLATE}`}</ReactMarkdown>
        </div>

        <div className="mt-20 p-10 bg-slate-900 rounded-3xl text-white text-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 opacity-20 blur-3xl"></div>
           <Sparkles size={48} className="mx-auto mb-6 text-blue-400" />
           <h3 className="text-2xl font-black mb-4">Ready to land your dream job?</h3>
           <p className="text-slate-400 mb-8 max-w-md mx-auto">Create an ATS-friendly resume in minutes with our professional builder.</p>
           <Link to="/builder" className="inline-flex px-8 py-4 bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20">
             Build My Resume Now
           </Link>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, User, Clock, Share2, CornerUpLeft } from "lucide-react";
import { blogPosts } from "../data/blogData";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#111111] text-white flex flex-col items-center justify-center font-sans p-8">
        <h2 className="text-2xl font-bold font-display uppercase tracking-wider mb-4">Post Not Found</h2>
        <p className="text-white/50 mb-8 max-w-md text-center">
          The article you are looking for has been moved or archived. Please explore other available columns on our blog.
        </p>
        <Link 
          to="/blog" 
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-750 text-white rounded-xl uppercase font-bold text-xs font-display tracking-widest transition-colors"
        >
          <ArrowLeft size={16} /> Return to Blog
        </Link>
      </div>
    );
  }

  // Helper converter for simple beautiful markdown rendering in JSX
  const renderContentLines = (text: string) => {
    const blocks = text.split("\n\n");
    return blocks.map((block, idx) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      if (trimmed.startsWith("# ")) {
        return (
          <h1 key={idx} className="font-display text-2xl md:text-4xl font-bold text-white uppercase tracking-tight mt-12 mb-6 leading-tight border-b border-white/5 pb-4">
            {trimmed.slice(2)}
          </h1>
        );
      }
      if (trimmed.startsWith("## ")) {
        return (
          <h2 key={idx} className="font-display text-xl md:text-2xl font-bold text-white uppercase tracking-tight mt-10 mb-4">
            {trimmed.slice(3)}
          </h2>
        );
      }
      if (trimmed.startsWith("- ")) {
        const items = trimmed.split("\n");
        return (
          <ul key={idx} className="list-disc pl-5 my-4 space-y-2 text-white/75 font-light">
            {items.map((item, itemIdx) => {
              const cleaned = item.replace(/^-\s+/, "");
              // Check for bold parts
              if (cleaned.includes("**")) {
                const parts = cleaned.split("**");
                return (
                  <li key={itemIdx}>
                    {parts.map((p, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold text-white">{p}</strong> : p)}
                  </li>
                );
              }
              return <li key={itemIdx}>{cleaned}</li>;
            })}
          </ul>
        );
      }
      if (trimmed.startsWith("> ")) {
        return (
          <blockquote key={idx} className="border-l-4 border-blue-500 bg-[#161616] p-6 rounded-r-xl my-6 font-display italic text-white/90">
            {trimmed.slice(2)}
          </blockquote>
        );
      }

      // Default paragraph, expand bold formatting safely
      if (trimmed.includes("**")) {
        const parts = trimmed.split("**");
        return (
          <p key={idx} className="text-[15px] text-white/70 leading-relaxed font-light mb-5">
            {parts.map((p, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold text-white">{p}</strong> : p)}
          </p>
        );
      }

      return (
        <p key={idx} className="text-[15px] text-white/70 leading-relaxed font-light mb-5">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <article className="min-h-screen bg-[#111111] text-white pt-28 pb-32 px-6 sm:px-12 md:px-20 lg:px-32 relative overflow-hidden font-sans">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto">
        {/* Navigation back and core information */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/5">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-blue-400 transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1.5 transition-transform" />
            Rearward to Blog Hub
          </Link>

          <button 
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert("Article link copied successfully!");
            }}
            className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
            title="Share this article"
          >
            <Share2 size={13} /> Share Link
          </button>
        </div>

        {/* Categories / Meta details */}
        <div className="space-y-4 mb-8">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] bg-blue-600 text-white px-3 py-1 rounded-md font-display inline-block">
            {post.category}
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight uppercase leading-[1.1] text-white">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-xs text-white/45 mt-4 uppercase tracking-wider font-bold">
            <span className="flex items-center gap-2"><Calendar size={13} /> {post.date}</span>
            <span className="flex items-center gap-2"><User size={13} /> {post.author}</span>
            <span className="flex items-center gap-2"><Clock size={13} /> 5 min read</span>
          </div>
        </div>

        {/* Post Banner Image */}
        <div className="relative aspect-[21/9] rounded-2xl overflow-hidden mb-12 border border-white/5 bg-neutral-900">
          <img 
            src={post.img} 
            alt={post.title} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-90"
          />
        </div>

        {/* Dynamic Parsed Content Column */}
        <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-headings:font-display">
          {renderContentLines(post.content)}
        </div>

        {/* Bottom Banner with Quick CTA to book call */}
        <div className="mt-20 p-8 sm:p-10 rounded-2xl bg-gradient-to-tr from-[#161616]/95 to-neutral-800/20 border border-white/5 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-blue-600/10 rounded-full blur-2xl"></div>
          <div>
            <h4 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-white mb-2">Want to replicate this blueprint?</h4>
            <p className="text-xs text-white/50 max-w-md">Schedule a complimentary operational review mapping custom ROI avenues for your ecommerce business.</p>
          </div>
          <Link 
            to="/book-call" 
            className="bg-blue-600 hover:bg-blue-750 text-white font-black px-6 py-3.5 rounded-xl text-xs uppercase tracking-widest font-display shadow-lg shadow-blue-500/15 whitespace-nowrap transition-transform hover:scale-[1.02]"
          >
            Arrange Consultation
          </Link>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex justify-center">
          <Link 
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/10 hover:border-white/30 rounded-xl uppercase font-bold text-xs tracking-widest font-display text-white transition-colors"
          >
            <CornerUpLeft size={14} /> Back to all articles
          </Link>
        </div>
      </div>
    </article>
  );
}

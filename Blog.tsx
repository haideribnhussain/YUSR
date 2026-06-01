import React from "react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";
import { blogPosts } from "../data/blogData";

const Blog = () => {
  return (
    <div className="min-h-screen bg-[#111111] text-white pt-24 pb-32 px-8 md:px-16 lg:px-24 font-space relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto mt-16">
        {/* Header Section */}
        <div className="mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-blue-500 font-bold block mb-4">Our Digital Blog</span>
          <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight uppercase leading-[1.1] text-white max-w-4xl">
            Ecommerce Intelligence <br />& scaling strategies.
          </h1>
          <p className="max-w-xl text-lg text-white/40 mt-6 font-light font-sans">
            Read current updates, direct playbook summaries, and technical analyses written by operational specialists inside our digital agency.
          </p>
        </div>

        {/* Blog Post List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Link
              key={index}
              to={`/blog/${post.slug}`}
              className="bg-[#161616] border border-white/5 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-300 flex flex-col group h-full cursor-pointer"
            >
              {/* Image Header with no-referrer as guided */}
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-white/5">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100" 
                />
                <span className="absolute top-4 left-4 text-[9px] font-black uppercase tracking-widest bg-blue-500 text-white px-2.5 py-1 rounded-md font-display">
                  {post.category}
                </span>
              </div>

              {/* Text Area */}
              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
                <div className="space-y-4">
                  {/* Meta items */}
                  <div className="flex items-center gap-4 text-xs text-white/30 uppercase tracking-wider font-bold">
                    <span className="flex items-center gap-1.5"><Calendar size={13} strokeWidth={2.5} /> {post.date}</span>
                    <span className="flex items-center gap-1.5"><User size={13} strokeWidth={2.5} /> {post.author}</span>
                  </div>

                  <h3 className="text-xl font-bold font-display tracking-tight text-white group-hover:text-blue-400 transition-colors uppercase leading-[1.2]">
                    {post.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed font-light line-clamp-3 font-sans">
                    {post.desc}
                  </p>
                </div>

                <div className="pt-8 border-t border-white/5 mt-6 flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-white/70 group-hover:text-blue-400 transition-all font-display self-start">
                  Read Article <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;

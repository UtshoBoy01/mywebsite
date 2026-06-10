import React, { useState } from 'react';
import { BLOG_POSTS_DATA } from '../data';
import { BlogPost } from '../types';
import { Search, Calendar, Clock, ThumbsUp, Eye, ArrowUpRight, BookOpen, X, Sparkles } from 'lucide-react';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  // Likes Tracking state to illustrate active reactivity
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [postLikesMap, setPostLikesMap] = useState<Record<string, number>>(() => {
    const initMap: Record<string, number> = {};
    BLOG_POSTS_DATA.forEach(p => {
      initMap[p.id] = p.likes;
    });
    return initMap;
  });

  const categories = ['All', 'SEO & Development', 'Paid Social Ads', 'Search Engine Marketing'];

  const filteredPosts = BLOG_POSTS_DATA.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTag = selectedTag === 'All' || post.category === selectedTag;

    return matchesSearch && matchesTag;
  });

  const handleLikeToggle = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent opening case details
    const currentlyLiked = likedPosts[postId];
    setLikedPosts(prev => ({ ...prev, [postId]: !currentlyLiked }));
    setPostLikesMap(prev => ({
      ...prev,
      [postId]: currentlyLiked ? prev[postId] - 1 : prev[postId] + 1
    }));
  };

  return (
    <section
      id="blog"
      className="py-24 bg-zinc-50 dark:bg-[#0b0b0e] transition-colors duration-300 border-t border-zinc-150 dark:border-zinc-900/60 shadow-inner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-emerald-400 font-bold">
            Insights & Strategy Blog
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-2 tracking-tight">
            Demonstrated Domain Expertise
          </h2>
          <p className="mt-4 text-neutral-500 dark:text-neutral-400 text-base leading-relaxed">
            I believe real authority comes from transparent education. Read my analysis on Conversion APIs, SEO crawler budgets, design principles, and bidding systems to outrank competitors.
          </p>
        </div>

        {/* Dashboard filter & Search Controls Row */}
        <div className="bg-white dark:bg-[#070709] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-850/80 mb-12 flex flex-col md:flex-row items-center gap-6 justify-between shadow-xs">
          
          {/* Categories left */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`btn-blog-tag-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedTag(cat)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer border ${
                  selectedTag === cat
                    ? 'bg-zinc-950 hover:bg-zinc-900 text-white dark:bg-white dark:hover:bg-zinc-100 dark:text-zinc-950 border-transparent shadow-xs'
                    : 'bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900/40 text-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-900 border-zinc-200/40 dark:border-zinc-850'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box right */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
            <input
              type="text"
              id="inp-blog-search"
              placeholder="Search technical insights..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-zinc-55 dark:bg-[#0b0b0e] text-neutral-950 dark:text-zinc-100 text-sm outline-none focus:bg-white dark:focus:bg-[#070709] focus:ring-1 focus:ring-emerald-500/50 transition-all font-sans"
            />
          </div>

        </div>

        {/* Blog Post grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPosts.map((post) => {
              const isLiked = likedPosts[post.id];
              return (
                <article
                  key={post.id}
                  id={`article-blog-post-${post.id}`}
                  onClick={() => {
                    setActivePost(post);
                    // increment views count under client sandbox
                    post.views += 1;
                  }}
                  className="bg-white dark:bg-[#0b0b0e] rounded-2xl border border-zinc-200 dark:border-zinc-850/80 p-6 flex flex-col justify-between hover:shadow-lg hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-300 group cursor-pointer"
                >
                  <div>
                    {/* Header values */}
                    <div className="flex gap-4 items-center text-xs text-neutral-400 font-mono mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-sans font-extrabold text-xl text-neutral-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-900/60 flex justify-between items-center">
                    <span className="inline-block text-[11px] font-mono uppercase bg-zinc-100 dark:bg-zinc-900/60 text-zinc-650 dark:text-zinc-400 px-2 py-1 rounded">
                      {post.category}
                    </span>

                    <div className="flex items-center gap-4 text-xs font-mono text-neutral-500 dark:text-neutral-400">
                      {/* Interactive Like Counter */}
                      <button
                        onClick={(e) => handleLikeToggle(post.id, e)}
                        id={`btn-like-post-${post.id}`}
                        className={`flex items-center gap-1 hover:text-indigo-600 dark:hover:text-emerald-400 cursor-pointer ${
                          isLiked ? 'text-indigo-600 dark:text-emerald-400' : ''
                        }`}
                        title="Like post"
                      >
                        <ThumbsUp size={14} className={isLiked ? 'fill-current' : ''} />
                        <span>{postLikesMap[post.id]}</span>
                      </button>
                      
                      <span className="flex items-center gap-1">
                        <Eye size={14} />
                        <span>{post.views}</span>
                      </span>

                      <span className="text-indigo-600 dark:text-emerald-400 font-bold hover:underline inline-flex items-center gap-0.5 text-xs font-sans">
                        Read
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-[#0b0b0e] rounded-2xl border border-zinc-200 dark:border-zinc-850">
            <BookOpen className="mx-auto text-neutral-300 dark:text-neutral-700" size={32} />
            <p className="mt-4 text-neutral-500 dark:text-neutral-400 text-sm font-medium">
              No articles match your exact query. Please try searching another term like "SEO" or "Meta".
            </p>
          </div>
        )}

        {/* CASE STUDY / ARTICLE FULL DETAILS WINDOW MODAL */}
        {activePost && (
          <div
            id="blog-detail-overlay"
            className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex justify-center items-start p-4 sm:p-6 md:p-10"
          >
            <div className="bg-white dark:bg-[#0b0b0e] rounded-2xl max-w-3xl w-full border border-zinc-200 dark:border-zinc-850 overflow-hidden shadow-2xl relative my-auto animate-in fade-in-50 zoom-in-95 duration-200">
              
              {/* Close Trigger top */}
              <button
                onClick={() => setActivePost(null)}
                id="btn-close-blog-detail"
                className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-black/75 text-white hover:bg-black transition-all hover:scale-105 border border-zinc-800 cursor-pointer"
                aria-label="Close Article"
              >
                <X size={18} />
              </button>

              <div className="relative aspect-video sm:aspect-2.5/1 overflow-hidden">
                <img
                  referrerPolicy="no-referrer"
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover brightness-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-[#0b0b0e]/30 to-transparent flex items-end p-6 sm:p-8">
                  <div>
                    <span className="font-mono text-xs text-indigo-400 dark:text-emerald-400 font-bold block uppercase tracking-widest mb-1">
                      {activePost.category}
                    </span>
                    <h2 className="font-sans font-black text-2xl sm:text-3xl text-white leading-tight">
                      {activePost.title}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Meta stats bar */}
              <div className="flex justify-between items-center px-6 sm:px-8 py-4 bg-zinc-55 dark:bg-[#070709] border-b border-zinc-150 dark:border-zinc-900/60 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                <div className="flex gap-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} />
                    {activePost.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} />
                    {activePost.readTime}
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="flex items-center gap-1">
                    <ThumbsUp size={13} />
                    {postLikesMap[activePost.id]} likes
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye size={13} />
                    {activePost.views} views
                  </span>
                </div>
              </div>

              {/* Dynamic blog content */}
              <div className="p-6 sm:p-8 max-h-[50vh] overflow-y-auto space-y-4">
                <div className="prose prose-neutral dark:prose-invert max-w-none text-neutral-700 dark:text-neutral-300 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-wrap font-sans">
                  {/* Simplistic custom layout parsing for subheadings and list structures to replace full markdown engine without bloated package footprint */}
                  {activePost.content.split('\n\n').map((paragraph, k) => {
                    if (paragraph.startsWith('### ')) {
                      return (
                        <h4 key={k} className="font-sans font-bold text-lg text-neutral-900 dark:text-white pt-3 border-l-2 border-indigo-600 pl-2">
                          {paragraph.substring(4)}
                        </h4>
                      );
                    }
                    if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                      return (
                        <ul key={k} className="list-disc pl-5 mt-2 space-y-1">
                          {paragraph.split('\n').map((li, lIdx) => (
                            <li key={lIdx} className="text-neutral-600 dark:text-neutral-400">
                              {li.replace(/^[-\d\.\s]+/, '')}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={k} className="text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans font-normal">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              </div>

              {/* Footer action bar */}
              <div className="px-6 py-4 bg-zinc-55 dark:bg-[#070709] border-t border-zinc-150 dark:border-zinc-900/60 flex justify-between items-center sm:px-8">
                <button
                  onClick={(e) => handleLikeToggle(activePost.id, e)}
                  id="btn-modal-like"
                  className={`flex items-center gap-2 px-3.5 py-2 border rounded-xl text-xs font-bold select-none cursor-pointer ${
                    likedPosts[activePost.id]
                      ? 'border-emerald-500 text-emerald-600 bg-emerald-55 dark:bg-emerald-950/20 dark:text-emerald-400'
                      : 'border-zinc-250 dark:border-zinc-800 text-zinc-650 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900/60'
                  }`}
                >
                  <ThumbsUp size={14} className={likedPosts[activePost.id] ? 'fill-current' : ''} />
                  {likedPosts[activePost.id] ? 'You liked this' : 'Appreciate article'}
                </button>
                <div className="inline-flex gap-2">
                  <span className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold font-sans">
                    <Sparkles size={12} />
                    Marketing Strategy
                  </span>
                  <button
                    onClick={() => setActivePost(null)}
                    className="px-5 py-2.5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 border border-transparent dark:border-zinc-800 rounded-xl font-bold text-xs cursor-pointer hover:scale-[1.01]"
                  >
                    Done Reading
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { foodymatData } from '../data/foodymatData';
import useScrollAnim from '../hooks/useScrollAnim';

export default function BlogPosts({ onNavigate, expandMode = false }) {
  const { blogPosts } = foodymatData;
  const sectionRef = useScrollAnim();
  const [selectedPost, setSelectedPost] = useState(null);

  const handlePostClick = (e, post) => {
    if (expandMode) {
      e.preventDefault();
      setSelectedPost(post);
      return;
    }
    if (onNavigate && post.link.startsWith('/')) {
      e.preventDefault();
      onNavigate(post.link);
    }
  };

  return (
    <section className="py-24 px-4 bg-white" id="blog">
      <div className="max-w-7xl mx-auto space-y-12" ref={sectionRef}>
        {/* Section Title */}
        <div className="text-center space-y-2">
          <div data-wow-delay="200">
            <span className="top-sub-title">Stories &amp; Insights</span>
          </div>
          <h2 className="section-main-title" data-wow-delay="300">
            Fahari Culinary Stories
          </h2>
          <p className="text-sm text-gray-500 max-w-xl mx-auto" data-wow-delay="400">
            Stories from our open kitchen, seasonal tasting notes, and botanical cocktail pairings in Malindi.
          </p>
          <div className="w-16 h-1 bg-[#E9004B] mx-auto rounded-full mt-3" data-wow-delay="500"></div>
        </div>

        {selectedPost && (
          <div className="p-8 rounded-2xl bg-[#FFF3F3] border border-pink-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#E9004B] uppercase tracking-wider">{selectedPost.date} · {selectedPost.category}</span>
              <button type="button" onClick={() => setSelectedPost(null)} className="text-xs font-bold text-gray-500 hover:text-[#E9004B] cursor-pointer">Close ✕</button>
            </div>
            <h3 className="font-['Quicksand'] font-bold text-2xl text-[#181818]">{selectedPost.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{selectedPost.excerpt}</p>
          </div>
        )}

        {/* Blog Cards Grid — 2 articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post, idx) => (
            <div
              key={idx}
              data-wow-delay={200 + idx * 200}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              {/* Image + Category badge */}
              <div className="relative overflow-hidden bg-gray-100" style={{ aspectRatio: '16/10' }}>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Crimson pill category badge */}
                <div className="absolute top-4 left-4 bg-[#E9004B] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  {post.category}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-7 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  {/* Date */}
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold mb-3">
                    <i className="fa-regular fa-calendar-days text-[#E9004B]"></i>
                    <span>{post.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-['Quicksand'] font-bold text-xl text-[#181818] group-hover:text-[#E9004B] transition-colors leading-snug">
                    <a href={post.link} onClick={(e) => handlePostClick(e, post)}>{post.title}</a>
                  </h3>

                  {/* Excerpt */}
                  {post.excerpt && (
                    <p className="text-xs text-gray-500 mt-2 line-clamp-2">{post.excerpt}</p>
                  )}
                </div>

                {/* Read More link */}
                <div className="pt-4 border-t border-gray-100">
                  <a
                    href={post.link}
                    onClick={(e) => handlePostClick(e, post)}
                    className="inline-flex items-center gap-2 text-sm font-bold font-['Quicksand'] text-[#E9004B] hover:gap-3 transition-all"
                  >
                    <span>Read More</span>
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

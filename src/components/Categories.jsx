import React, { useRef, useState, useEffect } from 'react';
import { foodymatData } from '../data/foodymatData';
import useScrollAnim from '../hooks/useScrollAnim';

export default function Categories({ onSelectCategory }) {
  const { categories } = foodymatData;
  const sectionRef = useScrollAnim();
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Track scroll position to update active indicator on phone view
  const handleScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const progress = el.scrollLeft / maxScroll;
    const totalPages = Math.max(1, categories.length - 2);
    const idx = Math.min(totalPages - 1, Math.round(progress * (totalPages - 1)));
    setActiveIndex(idx);
  };

  // Gentle auto-scroll on mobile carousel
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      const el = carouselRef.current;
      if (!el || window.innerWidth >= 640) return;
      const firstCard = el.firstElementChild;
      if (!firstCard) return;
      const step = firstCard.offsetWidth + 12; // card width + gap-3 (12px)
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 5) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const scrollToStep = (stepIndex) => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 12;
    el.scrollTo({ left: stepIndex * step, behavior: 'smooth' });
  };

  const totalDots = Math.max(1, categories.length - 2);

  return (
    <section className="py-20 px-4 bg-[#FFF3F3]">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12" ref={sectionRef}>
        {/* Section Title */}
        <div className="text-center space-y-2" data-wow-delay="0">
          <div className="top-sub-title-wrap" data-wow-delay="200">
            <span className="top-sub-title">Fresh &amp; Handcrafted</span>
          </div>
          <h2 className="section-main-title" data-wow-delay="300">
            Our Categories
          </h2>
          <div className="w-16 h-1 bg-[#E9004B] mx-auto rounded-full mt-3" data-wow-delay="400"></div>
        </div>

        {/* Category Items — Smooth horizontal carousel on phone view, grid on sm+ */}
        <div className="space-y-4">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex sm:grid sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 gap-3 sm:gap-4
                       overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-smooth
                       no-scrollbar pb-2 sm:pb-0 -mx-1 px-1"
          >
            {categories.map((cat, idx) => (
              <div
                key={idx}
                data-wow-delay={200 + idx * 60}
                onClick={() => onSelectCategory && onSelectCategory(cat.name)}
                className="flex-shrink-0 w-[calc((100%-24px)/3)] sm:w-auto snap-start
                           bg-white rounded-2xl py-5 sm:py-6 px-2 text-center border-2 border-transparent
                           hover:border-[#E9004B] transition-all duration-300 cursor-pointer group
                           flex flex-col items-center justify-center shadow-sm hover:shadow-lg"
              >
                {/* Circular thumb */}
                <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-gray-100 bg-[#FFF3F3]
                                flex items-center justify-center mb-2.5 sm:mb-3 group-hover:border-[#E9004B]
                                transition-colors duration-300 overflow-hidden ${cat.isPhoto ? 'p-0' : 'p-2.5'}`}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className={`w-full h-full ${cat.isPhoto ? 'object-cover' : 'object-contain'} group-hover:scale-110 transition-transform duration-300`}
                  />
                </div>
                <h3 className="font-['Quicksand'] font-bold text-xs sm:text-sm text-[#181818] group-hover:text-[#E9004B] transition-colors leading-tight">
                  {cat.name}
                </h3>
                <span className="text-[11px] text-gray-400 font-medium mt-0.5">
                  ({cat.count})
                </span>
              </div>
            ))}
          </div>

          {/* Carousel Pagination Dots (Phone view only) */}
          <div className="flex sm:hidden items-center justify-center gap-1.5 pt-1">
            {Array.from({ length: totalDots }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToStep(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? 'w-5 bg-[#E9004B]'
                    : 'w-1.5 bg-pink-200 hover:bg-pink-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

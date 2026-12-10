import React from 'react';
import { foodymatData } from '../data/foodymatData';
import useScrollAnim from '../hooks/useScrollAnim';

export default function SuperDeals({ onAddToCart }) {
  const { deals } = foodymatData;
  const sectionRef = useScrollAnim();

  return (
    <section id="deals" className="py-20 px-4 bg-[#FFF3F3] scroll-mt-16">
      <div className="max-w-7xl mx-auto space-y-12" ref={sectionRef}>
        {/* Section Title */}
        <div className="text-center space-y-2">
          <div data-wow-delay="200">
            <span className="top-sub-title">Fahari Signatures</span>
          </div>
          <h2 className="section-main-title" data-wow-delay="300">
            Signature Dishes &amp; Pours
          </h2>
          <p className="text-sm text-gray-500 max-w-xl mx-auto" data-wow-delay="400">
            Guest favorites from our Malindi kitchen and cocktail bar—prepared fresh to order for dine-in or delivery.
          </p>
          <div className="w-16 h-1 bg-[#E9004B] mx-auto rounded-full mt-3" data-wow-delay="500"></div>
        </div>

        {/* Deals Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-6">
          {deals.map((item, idx) => (
            <div
              key={item.id}
              data-wow-delay={200 + idx * 100}
              className="bg-white rounded-2xl overflow-hidden foodymat-card flex flex-col group relative shadow-sm hover:shadow-xl"
            >
              {/* HOT DEAL badge */}
              <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 bg-[#E9004B] text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full uppercase tracking-wider sm:tracking-widest shadow">
                HOT DEAL
              </div>

              {/* Food Image — full width rectangular */}
              <div className="relative w-full overflow-hidden bg-gray-50" style={{ aspectRatio: '4/3' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-2 sm:space-y-3">
                <div>
                  <div className="text-[10px] sm:text-[11px] text-gray-400 font-semibold uppercase tracking-wider">{item.category}</div>
                  <h3 className="font-['Quicksand'] font-bold text-sm sm:text-base text-[#181818] group-hover:text-[#E9004B] transition-colors line-clamp-1 mt-0.5">
                    {item.title}
                  </h3>

                  {/* Star rating row — 5 gold stars */}
                  <div className="flex items-center gap-0.5 text-amber-400 text-[10px] sm:text-xs mt-1 sm:mt-1.5">
                    {[1,2,3,4,5].map(s => (
                      <i key={s} className="fa-solid fa-star"></i>
                    ))}
                    <span className="text-gray-400 text-[10px] sm:text-[11px] ml-1">({item.rating})</span>
                  </div>
                </div>

                {/* Price + Add button */}
                <div className="pt-2 flex items-center justify-between gap-1.5 sm:gap-2 border-t border-gray-100">
                  <div className="flex flex-wrap items-baseline gap-x-1 sm:gap-x-1.5 gap-y-0.5 min-w-0">
                    <span className="text-sm sm:text-base xl:text-lg font-bold font-['Quicksand'] text-[#E9004B] whitespace-nowrap">
                      KSh {item.price.toLocaleString()}
                    </span>
                    {item.oldPrice && (
                      <span className="text-[10px] sm:text-[11px] text-gray-400 line-through whitespace-nowrap">
                        KSh {item.oldPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onAddToCart(item)}
                    className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 rounded-full bg-pink-50 text-[#E9004B] hover:bg-[#E9004B] hover:text-white transition-colors flex items-center justify-center shadow-sm cursor-pointer"
                    title="Add to Cart"
                  >
                    <i className="fa-solid fa-plus text-xs sm:text-sm"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All button */}
        <div className="text-center pt-4" data-wow-delay="600">
          <button className="btn-outline">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}

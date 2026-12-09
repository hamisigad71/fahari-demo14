import React from 'react';
import { foodymatData } from '../data/foodymatData';
import useScrollAnim from '../hooks/useScrollAnim';

export default function Chefs() {
  const { chefs } = foodymatData;
  const sectionRef = useScrollAnim();

  return (
    <section className="py-24 px-4 bg-[#FFF3F3]" id="about">
      <div className="max-w-7xl mx-auto space-y-12" ref={sectionRef}>
        {/* Section Title */}
        <div className="text-center space-y-2">
          <div data-wow-delay="200">
            <span className="top-sub-title">Inside Fahari Lounge</span>
          </div>
          <h2 className="section-main-title" data-wow-delay="300">
            Our Dining Spaces
          </h2>
          <div className="w-16 h-1 bg-[#E9004B] mx-auto rounded-full mt-3" data-wow-delay="400"></div>
        </div>

        {/* Chefs Grid — 3 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {chefs.map((chef, idx) => (
            <div
              key={idx}
              data-wow-delay={200 + idx * 150}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 chef-card flex flex-col"
            >
              {/* Photo occupies top ~80% — with slide-up social overlay */}
              <div className="relative overflow-hidden" style={{ flex: '0 0 80%', minHeight: '300px' }}>
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ minHeight: '300px', objectPosition: 'center top' }}
                />

                {/* Social icons overlay — slides up from bottom on hover */}
                <div className="chef-social-overlay absolute bottom-0 left-0 right-0 py-4 bg-white/95 backdrop-blur-md flex items-center justify-center gap-5 shadow-lg">
                  <a href="#" className="text-[#181818] hover:text-[#E9004B] transition-colors">
                    <i className="fa-brands fa-facebook-f text-sm"></i>
                  </a>
                  <a href="#" className="text-[#181818] hover:text-[#E9004B] transition-colors">
                    <i className="fa-brands fa-x-twitter text-sm"></i>
                  </a>
                  <a href="#" className="text-[#181818] hover:text-[#E9004B] transition-colors">
                    <i className="fa-brands fa-pinterest-p text-sm"></i>
                  </a>
                  <a href="#" className="text-[#181818] hover:text-[#E9004B] transition-colors">
                    <i className="fa-brands fa-instagram text-sm"></i>
                  </a>
                </div>
              </div>

              {/* Name + Role at bottom (~20%) */}
              <div className="p-6 text-center space-y-1 flex-1 flex flex-col justify-center">
                <h3 className="font-['Quicksand'] font-bold text-xl text-[#181818]">
                  {chef.name}
                </h3>
                <div className="text-xs uppercase tracking-wider text-[#E9004B] font-semibold">
                  {chef.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

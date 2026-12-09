import React from 'react';
import { foodymatData } from '../data/foodymatData';
import useScrollAnim from '../hooks/useScrollAnim';

export default function WhyChooseUs() {
  const { whyChooseUs } = foodymatData;
  const sectionRef = useScrollAnim();

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" ref={sectionRef}>
        {/* Left Column Content */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-2">
            <div data-wow-delay="200">
              <span className="top-sub-title">Why We Are The Best</span>
            </div>
            <h2 className="section-main-title" data-wow-delay="300">
              {whyChooseUs.title}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed" data-wow-delay="400">
              {whyChooseUs.subtitle}
            </p>
          </div>

          {/* Features list — crimson icon circle (40px), bold title, gray desc */}
          <div className="space-y-5">
            {whyChooseUs.features.map((feat, idx) => (
              <div
                key={idx}
                data-wow-delay={300 + idx * 150}
                className="flex items-start gap-5 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-pink-200 transition-all group"
              >
                {/* Crimson icon circle, 40px */}
                <div className="w-10 h-10 rounded-full bg-[#E9004B] text-white flex items-center justify-center text-base flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                  <i className={feat.icon}></i>
                </div>
                <div>
                  <h3 className="font-['Quicksand'] font-bold text-lg text-[#181818] group-hover:text-[#E9004B] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column Image */}
        <div className="lg:col-span-6 flex justify-center" data-wow-delay="400">
          <img
            src={whyChooseUs.image}
            alt="Fahari Lounge Malindi Glass Entrance & Patio"
            className="w-full max-w-lg rounded-3xl object-cover aspect-[4/3] shadow-2xl hover:scale-[1.02] transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
}

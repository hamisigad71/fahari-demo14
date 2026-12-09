import React from 'react';
import { foodymatData } from '../data/foodymatData';
import useScrollAnim from '../hooks/useScrollAnim';

const stepIcons = [
  "fa-solid fa-location-dot",
  "fa-solid fa-burger",
  "fa-solid fa-credit-card",
  "fa-solid fa-person-biking"
];

export default function HowToOrder() {
  const { howToOrder } = foodymatData;
  const sectionRef = useScrollAnim();

  return (
    <section
      className="py-24 px-4 relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${howToOrder.bgImage})`
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/88 backdrop-blur-[2px]"></div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10" ref={sectionRef}>
        {/* Section Title */}
        <div className="text-center space-y-2">
          <div data-wow-delay="200">
            <span className="top-sub-title">Simple 4 Steps</span>
          </div>
          <h2 className="section-main-title" data-wow-delay="300">
            {howToOrder.title}
          </h2>
          <p className="text-sm text-gray-500 max-w-xl mx-auto" data-wow-delay="400">
            {howToOrder.subtitle}
          </p>
          <div className="w-16 h-1 bg-[#E9004B] mx-auto rounded-full mt-3" data-wow-delay="500"></div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {howToOrder.steps.map((st, idx) => (
            <div
              key={idx}
              data-wow-delay={200 + idx * 150}
              className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 text-center border border-pink-100 shadow-lg
                         hover:shadow-2xl transition-all duration-300 relative group flex flex-col items-center h-full"
            >
              {/* Step number — large ghost number */}
              <div className="absolute top-2.5 right-3 sm:top-4 sm:right-5 font-['Quicksand'] font-black text-2xl sm:text-4xl text-pink-100 group-hover:text-[#E9004B]/10 transition-colors select-none">
                {st.step}
              </div>

              {/* Step number circle */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#E9004B] text-white flex items-center justify-center font-['Quicksand'] font-bold text-xs sm:text-sm mb-3 sm:mb-4 shadow-md">
                {st.step}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-pink-50 text-[#E9004B] flex items-center justify-center text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-5 lg:mb-6 group-hover:scale-110 group-hover:bg-[#E9004B] group-hover:text-white transition-all duration-300 shadow-md">
                <i className={stepIcons[idx]}></i>
              </div>

              <h3 className="font-['Quicksand'] font-bold text-sm sm:text-lg lg:text-xl text-[#181818] mb-1.5 sm:mb-3 group-hover:text-[#E9004B] transition-colors leading-snug">
                {st.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

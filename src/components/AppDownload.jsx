import React from 'react';
import { foodymatData } from '../data/foodymatData';

export default function AppDownload({ onNavigate }) {
  const { appDownload } = foodymatData;

  return (
    <section className="py-20 px-4 bg-[#FFF0F4] relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Text */}
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs uppercase tracking-widest text-[#E9004B] font-bold font-['Quicksand']">
            Malindi Sanctuary
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Quicksand'] text-[#181818] leading-tight">
            {appDownload.title}
          </h2>

          <p className="text-sm text-gray-600 max-w-lg leading-relaxed">
            Set beneath coastal tropical trees with an indoor velvet lounge, reflecting pond, and shaded terrace—join us for lunch, sunset tapas, or private celebrations.
          </p>

          {/* Points */}
          <div className="space-y-3 pt-2">
            {appDownload.points.map((pt, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#E9004B] text-white flex items-center justify-center text-xs flex-shrink-0">
                  <i className="fa-solid fa-check"></i>
                </div>
                <span className="text-sm font-semibold text-gray-800">{pt}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('/reservations')}
              className="btn-primary cursor-pointer"
            >
              Book a Table
            </button>
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('/menu')}
              className="btn-outline cursor-pointer"
            >
              Explore Menu
            </button>
          </div>
        </div>

        {/* Right Venue Showcase */}
        <div className="lg:col-span-6 flex justify-center">
          <img
            src={appDownload.venueImage}
            alt="Fahari Lounge Malindi Exterior Pavilion"
            className="w-full max-w-xl rounded-3xl object-cover aspect-[16/10] shadow-2xl hover:-translate-y-1 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
}

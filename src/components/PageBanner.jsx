import React from 'react';

export default function PageBanner({ title, subtitle, bgImage, onNavigate }) {
  return (
    <section
      className="relative bg-[#181818] py-16 sm:py-24 px-4 overflow-hidden bg-cover bg-center"
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : undefined}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#121224]/92 via-[#181818]/85 to-[#121224]/88" />
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-['Quicksand'] font-bold text-[#E9004B]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="text-white/80 hover:text-[#E9004B] transition-colors"
          >
            Home
          </a>
          <span className="text-white/40">/</span>
          <span>{title}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold font-['Quicksand'] text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

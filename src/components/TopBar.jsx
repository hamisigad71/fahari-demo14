import React from 'react';
import { foodymatData } from '../data/foodymatData';

export default function TopBar() {
  const { topBar } = foodymatData;

  return (
    <div className="bg-[#111215] text-[#a0a0a0] text-xs py-2.5 px-4 hidden md:block border-b border-[#222]">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-truck-fast text-[#E9004B]"></i>
            <span>{topBar.deliveryText}</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <i className="fa-regular fa-envelope text-[#E9004B]"></i>
            <a href={`mailto:${topBar.email}`} className="hover:text-white transition-colors">{topBar.email}</a>
          </div>

          <div className="flex items-center gap-3">
            {topBar.socials.map((s, idx) => (
              <a key={idx} href={s.link} className="hover:text-[#E9004B] transition-colors">
                <i className={s.icon}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

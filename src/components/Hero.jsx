import React, { useState, useRef, useEffect } from 'react';
import { foodymatData } from '../data/foodymatData';
import { 
  Search, 
  Star, 
  ChevronDown, 
  Check, 
  Clock, 
  ShieldCheck, 
  UtensilsCrossed 
} from 'lucide-react';

export default function Hero({ onSearch }) {
  const { hero, categories } = foodymatData;
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    if (onSearch) {
      onSearch({ category: selectedCategory, query: searchQuery });
    }
  };

  return (
    <section 
      className="relative min-h-[460px] sm:min-h-[600px] lg:min-h-[660px] flex items-end sm:items-center bg-cover bg-[position:65%_center] sm:bg-center bg-no-repeat pt-44 pb-6 sm:py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundImage: `url(${hero.bgImage})` }}
    >
      {/* Bottom-only fade on mobile so the venue photo stays bright and unobstructed */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent sm:bg-gradient-to-r sm:from-black/75 sm:via-black/40 sm:to-transparent" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        
        {/* Left Column Content */}
        <div className="lg:col-span-7 space-y-3 sm:space-y-5">
          
          {/* Editorial Subtitle with Accent Line */}
          <div className="inline-flex items-center gap-2">
            <span className="w-5 h-0.5 bg-[#E9004B] rounded-full" />
            <span className="text-[11px] sm:text-sm font-bold font-['Quicksand'] uppercase tracking-widest text-white/90">
              {hero.subtitle || "Tapas · Grill · Malindi"}
            </span>
          </div>

          {/* Crisp, Single-Line Restaurant Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold font-['Quicksand'] text-white tracking-tight leading-[1.1]">
            {hero.title}
          </h1>

          <p className="hidden sm:block text-sm sm:text-base text-white/85 max-w-md font-normal leading-relaxed">
            Flame-seared steaks, coastal seafood &amp; signature cocktails on Lamu Road.
          </p>

          {/* Unified Single-Bar Search Form (Clean on Phone & Desktop) */}
          <form 
            onSubmit={handleSearchSubmit}
            className="bg-white rounded-xl sm:rounded-full p-1.5 sm:p-2 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center max-w-xl"
          >
            {/* Mobile & Desktop Unified Input Row */}
            <div className="flex items-center flex-1 min-w-0">
              {/* Compact Category Selector */}
              <div className="relative flex-shrink-0" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="h-10 sm:h-11 px-3 sm:px-4 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#181818] hover:text-[#E9004B] transition-colors border-r border-gray-200 cursor-pointer"
                  aria-expanded={dropdownOpen}
                >
                  <span className="truncate max-w-[96px] sm:max-w-[130px]">
                    {selectedCategory || "All Categories"}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 flex-shrink-0 ${dropdownOpen ? 'rotate-180 text-[#E9004B]' : ''}`} />
                </button>

                {/* Category Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-52 bg-white shadow-2xl rounded-xl py-1.5 border border-gray-100 z-50 max-h-60 overflow-y-auto">
                    <button
                      type="button"
                      onClick={() => { setSelectedCategory(''); setDropdownOpen(false); }}
                      className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between font-medium transition-colors ${
                        selectedCategory === '' 
                          ? 'bg-pink-50 text-[#E9004B] font-bold' 
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>All Categories</span>
                      {selectedCategory === '' && <Check className="w-3.5 h-3.5 text-[#E9004B]" />}
                    </button>
                    
                    {categories.map((c, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => { setSelectedCategory(c.name); setDropdownOpen(false); }}
                        className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between font-medium transition-colors ${
                          selectedCategory === c.name 
                            ? 'bg-pink-50 text-[#E9004B] font-bold' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="truncate">{c.name}</span>
                        {selectedCategory === c.name && <Check className="w-3.5 h-3.5 text-[#E9004B]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Text Input */}
              <div className="relative flex-1 flex items-center min-w-0">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search menu..."
                  className="w-full px-3 py-2.5 text-xs sm:text-sm text-gray-800 bg-transparent focus:outline-none placeholder-gray-400"
                />
              </div>

              {/* Mobile Inline Search Submit Button */}
              <button
                type="submit"
                aria-label="Find Food"
                className="sm:hidden inline-flex items-center justify-center rounded-lg bg-[#E9004B] text-white px-4 h-10 text-xs font-bold font-['Quicksand'] hover:bg-[#c90040] active:scale-95 transition-all flex-shrink-0 cursor-pointer"
              >
                Search
              </button>
            </div>

            {/* Desktop Primary Action Button */}
            <button
              type="submit"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#E9004B] px-7 h-11 text-sm font-bold font-['Quicksand'] text-white hover:bg-[#c90040] transition-colors flex-shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Find Food</span>
            </button>
          </form>

          {/* Clean Inline Trust Metrics Strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 text-xs text-white/85">
            <div className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="font-bold text-white">4.9</span>
              <span className="text-white/70">(12k+)</span>
            </div>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#E9004B]" />
              <span>25–35 min delivery</span>
            </div>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-white/30" />
            <div className="hidden sm:flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Freshly prepared</span>
            </div>
          </div>

          {/* Venue Highlights (Desktop/Tablet Only so mobile keeps the photo clear) */}
          <div className="hidden sm:block pt-3 border-t border-white/15 max-w-lg">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-[11px] font-bold font-['Quicksand'] text-white/60 uppercase tracking-wider">
                {hero.riderSub}:
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {hero.highlights.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-white/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Floating Badge (Desktop Only) */}
        <div className="hidden lg:flex lg:col-span-5 justify-end">
          <div className="bg-white p-6 rounded-2xl shadow-2xl max-w-xs space-y-3 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#E9004B] text-white flex items-center justify-center flex-shrink-0">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-bold font-['Quicksand'] text-[#181818] leading-tight">
                  {hero.dishesBadge}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">
                  Dine-In · Terrace · Delivery
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="text-gray-500 font-semibold">4.9/5 Rating</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

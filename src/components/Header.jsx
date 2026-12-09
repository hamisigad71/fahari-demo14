import React, { useState, useEffect } from 'react';
import { foodymatData } from '../data/foodymatData';

export default function Header({ currentRoute = '/', onNavigate, cartCount, onOpenCart }) {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (e, href) => {
    if (onNavigate && href && href.startsWith('/')) {
      e.preventDefault();
      setActiveDropdown(null);
      setMobileMenuOpen(false);
      onNavigate(href);
    }
  };

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header
        className={`w-full transition-all duration-300 z-40 ${
          isSticky
            ? 'fixed top-0 left-0 bg-white/95 backdrop-blur-md shadow-[0_6px_24px_rgba(13,39,98,0.08)] border-b border-gray-100 py-2.5 sm:py-3'
            : 'relative bg-white border-b border-gray-100 py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 flex items-center justify-between gap-3">
          {/* Brand Logo — High-contrast horizontal lockup for mobile & desktop */}
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0 group focus:outline-none"
            aria-label="Fahari Lounge Malindi Home"
          >
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#0d2762] flex items-center justify-center shadow-sm ring-1 ring-[#d8a22a]/40 group-hover:bg-[#133480] transition-colors flex-shrink-0">
              <svg
                viewBox="0 0 36 36"
                className="w-6 h-6 sm:w-7 sm:h-7"
                aria-hidden="true"
              >
                <g transform="translate(18, 18) rotate(45)">
                  <rect x="-11" y="-6.5" width="4" height="13" rx="1.5" fill="#d8a22a" />
                  <rect x="-2" y="-9.5" width="4" height="19" rx="1.5" fill="#f3c956" />
                  <rect x="7" y="-6.5" width="4" height="13" rx="1.5" fill="#d8a22a" />
                </g>
              </svg>
            </span>

            <span className="flex flex-col leading-none">
              <span className="font-['Roboto_Slab',Georgia,serif] font-bold text-[15px] sm:text-[18px] tracking-[0.06em] text-[#0d2762] uppercase whitespace-nowrap">
                Fahari Lounge
              </span>
              <span className="mt-1 flex items-center gap-1.5">
                <span className="h-[1.5px] w-3.5 bg-[#c99322] rounded-full" />
                <span className="font-['Quicksand',sans-serif] font-extrabold text-[10px] sm:text-[10.5px] tracking-[0.26em] text-[#b8841a] uppercase">
                  Malindi
                </span>
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {foodymatData.navigation.map((item, idx) => {
              const isActive = currentRoute === item.href;
              return (
                <div
                  key={idx}
                  className="relative group py-2"
                  onMouseEnter={() => item.subItems && setActiveDropdown(idx)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    className={`font-['Quicksand'] font-bold text-[15px] transition-colors flex items-center gap-1.5 ${
                      isActive ? 'text-[#E9004B]' : 'text-[#181818] hover:text-[#E9004B]'
                    }`}
                  >
                    {item.title}
                    {item.subItems && (
                      <i className="fa-solid fa-chevron-down text-[10px] text-gray-400 group-hover:text-[#E9004B] group-hover:rotate-180 transition-transform"></i>
                    )}
                  </a>

                  {/* Submenu Dropdown */}
                  {item.subItems && activeDropdown === idx && (
                    <div className="absolute top-full left-0 min-w-[200px] bg-white shadow-xl rounded-xl py-3 border border-gray-100 z-50">
                      {item.subItems.map((sub, sIdx) => {
                        const label = typeof sub === 'string' ? sub : sub.label;
                        const href = typeof sub === 'string' ? item.href : sub.href;
                        return (
                          <a
                            key={sIdx}
                            href={href}
                            onClick={(e) => handleNav(e, href)}
                            className="block px-5 py-2 text-sm text-[#575757] hover:text-[#E9004B] hover:bg-pink-50/50 transition-all font-medium"
                          >
                            {label}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Header Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3.5 lg:gap-5">
            {/* Phone call pill */}
            <div className="hidden xl:flex items-center gap-3 pr-4 border-r border-gray-200">
              <div className="w-10 h-10 rounded-full bg-pink-100/70 text-[#E9004B] flex items-center justify-center text-lg">
                <i className="fa-solid fa-phone-volume"></i>
              </div>
              <div>
                <div className="text-[11px] text-gray-400 uppercase font-semibold">Call Anytime</div>
                <a href="tel:0742630973" className="font-['Quicksand'] font-bold text-sm text-[#181818] hover:text-[#E9004B]">
                  0742630973
                </a>
              </div>
            </div>

            {/* Cart Icon */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative w-10 h-10 rounded-xl bg-[#FFF5F7] lg:bg-transparent border border-pink-100 lg:border-transparent hover:bg-pink-50 lg:hover:bg-gray-100 flex items-center justify-center transition-colors text-[#181818] hover:text-[#E9004B] cursor-pointer"
              aria-label="View Cart"
            >
              <i className="fa-solid fa-basket-shopping text-lg sm:text-xl"></i>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#E9004B] text-white text-[11px] font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Reservation Button */}
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('/reservations')}
              className="hidden sm:inline-flex btn-primary cursor-pointer"
            >
              Reservation
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-colors focus:outline-none cursor-pointer ${
                mobileMenuOpen
                  ? 'bg-[#E9004B] text-white shadow-sm'
                  : 'bg-gray-100 text-[#0d2762] hover:bg-gray-200'
              }`}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 pb-5 space-y-2 shadow-2xl max-h-[calc(100dvh-145px)] overflow-y-auto">
            {foodymatData.navigation.map((item, idx) => {
              const isActive = currentRoute === item.href;
              return (
                <div key={idx} className="rounded-xl border border-gray-100/80 overflow-hidden">
                  <a
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    className={`font-['Quicksand'] font-bold text-[15px] flex items-center justify-between px-3.5 py-2.5 transition-colors ${
                      isActive
                        ? 'bg-pink-50/80 text-[#E9004B]'
                        : 'text-[#181818] hover:bg-gray-50 hover:text-[#E9004B]'
                    }`}
                  >
                    <span>{item.title}</span>
                    <i className={`fa-solid fa-chevron-right text-[11px] ${isActive ? 'text-[#E9004B]' : 'text-gray-300'}`}></i>
                  </a>
                  {item.subItems && (
                    <div className="px-3.5 pb-2.5 pt-1 flex flex-wrap gap-1.5 bg-gray-50/60 border-t border-gray-100/70">
                      {item.subItems.map((sub, sIdx) => {
                        const label = typeof sub === 'string' ? sub : sub.label;
                        const href = typeof sub === 'string' ? item.href : sub.href;
                        return (
                          <a
                            key={sIdx}
                            href={href}
                            onClick={(e) => handleNav(e, href)}
                            className="text-xs font-medium text-[#575757] hover:text-[#E9004B] bg-white border border-gray-200/80 rounded-full px-3 py-1 transition-colors"
                          >
                            {label}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-2 grid grid-cols-2 gap-2.5">
              <a
                href="tel:0742630973"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0d2762] text-[#0d2762] font-['Quicksand'] font-bold text-sm py-2.5 px-3 hover:bg-[#0d2762] hover:text-white transition-colors"
              >
                <i className="fa-solid fa-phone text-xs"></i>
                <span>Call Us</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onNavigate) onNavigate('/reservations');
                }}
                className="btn-primary !py-2.5 !px-3 w-full cursor-pointer"
              >
                Reserve Table
              </button>
            </div>

            <p className="text-[11px] text-center text-gray-400 pt-1">
              <i className="fa-solid fa-location-dot text-[#E9004B] mr-1"></i>
              {foodymatData.topBar.address}
            </p>
          </div>
        )}
      </header>
    </>
  );
}

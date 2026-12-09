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
    <header className={`w-full transition-all duration-300 z-40 ${
      isSticky 
        ? 'fixed top-0 left-0 bg-white shadow-md py-3.5 animate-fadeIn' 
        : 'relative bg-white py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="/" onClick={(e) => handleNav(e, '/')} className="flex-shrink-0">
          <img 
            src="/image/logo/logo-dark.svg" 
            alt="Fahari Lounge Malindi" 
            className="h-11 sm:h-12 w-auto object-contain"
          />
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
                  <div className="absolute top-full left-0 min-w-[200px] bg-white shadow-xl rounded-xl py-3 border border-gray-100 animate-fadeIn z-50">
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
        <div className="flex items-center gap-5">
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
            onClick={onOpenCart} 
            className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors text-gray-700 cursor-pointer"
            aria-label="View Cart"
          >
            <i className="fa-solid fa-basket-shopping text-xl"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E9004B] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Reservation Button */}
          <button 
            onClick={() => onNavigate && onNavigate('/reservations')} 
            className="hidden sm:inline-flex btn-primary cursor-pointer"
          >
            Reservation
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-2xl text-[#181818] hover:text-[#E9004B] focus:outline-none"
            aria-label="Toggle menu"
          >
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-6 space-y-4 shadow-xl animate-fadeIn">
          {foodymatData.navigation.map((item, idx) => (
            <div key={idx} className="border-b border-gray-100 pb-2">
              <a 
                href={item.href} 
                onClick={(e) => handleNav(e, item.href)}
                className="font-['Quicksand'] font-bold text-base text-[#181818] hover:text-[#E9004B] block py-1"
              >
                {item.title}
              </a>
              {item.subItems && (
                <div className="pl-4 space-y-1 mt-1">
                  {item.subItems.map((sub, sIdx) => {
                    const label = typeof sub === 'string' ? sub : sub.label;
                    const href = typeof sub === 'string' ? item.href : sub.href;
                    return (
                      <a 
                        key={sIdx} 
                        href={href}
                        onClick={(e) => handleNav(e, href)}
                        className="block text-sm text-gray-500 hover:text-[#E9004B] py-1"
                      >
                        {label}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          <div className="pt-2">
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                if (onNavigate) onNavigate('/reservations');
              }}
              className="w-full btn-primary cursor-pointer"
            >
              Reservation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

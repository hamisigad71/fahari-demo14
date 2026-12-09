import React, { useState, useEffect, useRef } from 'react';

export default function MobileBottomNav({ currentRoute = '/', onNavigate, cartCount = 0, onOpenCart }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  const items = [
    { id: 'home', label: 'Home', route: '/' },
    { id: 'menu', label: 'Menu', route: '/menu' },
    { id: 'deals', label: 'Shop', route: '/shop' },
    { id: 'cart', label: 'Cart', badge: cartCount },
    { id: 'book', label: 'Book', route: '/reservations' },
  ];

  const routeIdx = items.findIndex((it) => it.route && it.route === currentRoute);

  useEffect(() => {
    if (routeIdx !== -1) setActiveIndex(routeIdx);
  }, [routeIdx]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const handleSelect = (idx, id, itemRoute) => {
    setActiveIndex(idx);
    if (id === 'cart') {
      if (onOpenCart) onOpenCart();
    } else if (itemRoute && onNavigate) {
      onNavigate(itemRoute);
    }
  };

  return (
    <>
      <style>{`
        .ek11-nav {
          --ek-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
          --ek-ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
          -webkit-tap-highlight-color: transparent;
          transform: ${mounted ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.96)'};
          opacity: ${mounted ? 1 : 0};
          transition:
            transform 260ms var(--ek-ease-out),
            opacity 260ms var(--ek-ease-out);
          will-change: transform, opacity;
        }
        .ek11-pill {
          transition: transform 250ms var(--ek-ease-in-out);
          will-change: transform;
        }
        .ek11-btn {
          touch-action: manipulation;
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
          transition: color 180ms ease;
        }
        .ek11-btn-inner {
          transition: transform 200ms var(--ek-ease-out);
        }
        .ek11-btn:active .ek11-btn-inner {
          transform: scale(0.93);
          transition-duration: 110ms;
        }
        .ek11-btn[data-active="true"] .ek11-icon-wrap {
          transform: translateY(-2px) scale(1.06);
        }
        .ek11-icon-wrap {
          transition: transform 200ms var(--ek-ease-out);
        }
        @media (prefers-reduced-motion: reduce) {
          .ek11-nav, .ek11-pill, .ek11-btn-inner, .ek11-icon-wrap {
            transition: opacity 150ms ease, color 150ms ease !important;
          }
          .ek11-btn:active .ek11-btn-inner,
          .ek11-btn[data-active="true"] .ek11-icon-wrap {
            transform: none !important;
          }
        }
      `}</style>

      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed left-3 right-3 z-50 ek11-nav"
        style={{ bottom: 'calc(10px + env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="relative grid grid-cols-5 items-center p-[5px] rounded-[22px] bg-[#121224]/92 backdrop-blur-xl border border-white/12 shadow-[0_18px_40px_-10px_rgba(12,12,28,0.75),0_0_25px_rgba(233,0,75,0.16)]">
          {/* Hardware-accelerated sliding active pill */}
          <div
            aria-hidden="true"
            className="ek11-pill absolute top-[5px] bottom-[5px] left-[5px] rounded-[17px] bg-[#E9004B] shadow-[0_6px_18px_-4px_rgba(233,0,75,0.65)] pointer-events-none"
            style={{
              width: 'calc((100% - 10px) / 5)',
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />

          {items.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                data-active={isActive}
                onClick={() => handleSelect(idx, item.id, item.route)}
                className={`ek11-btn relative z-10 flex flex-col items-center justify-center py-2 px-1 rounded-[16px] cursor-pointer focus:outline-none ${
                  isActive ? 'text-white' : 'text-gray-300/80'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="ek11-btn-inner flex flex-col items-center gap-0.5">
                  <span className="ek11-icon-wrap relative flex items-center justify-center h-5 w-5">
                    {item.id === 'home' && (
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
                      </svg>
                    )}
                    {item.id === 'menu' && (
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 19h16M5 16a7 7 0 0 1 14 0M12 6v3M9 6h6" />
                      </svg>
                    )}
                    {item.id === 'deals' && (
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2l2.6 5.3 5.9.8-4.2 4.1 1 5.8-5.3-2.8L6.7 18l1-5.8-4.2-4.1 5.9-.8z" />
                      </svg>
                    )}
                    {item.id === 'cart' && (
                      <>
                        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 7h12l-1 13H7L6 7z" />
                          <path d="M9 7a3 3 0 0 1 6 0" />
                        </svg>
                        {item.badge > 0 && (
                          <span
                            className={`absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full text-[9px] font-bold flex items-center justify-center leading-none ${
                              isActive
                                ? 'bg-white text-[#E9004B]'
                                : 'bg-[#E9004B] text-white'
                            }`}
                            style={{ fontVariantNumeric: 'tabular-nums' }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {item.id === 'book' && (
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M8 3v4M16 3v4M3 10h18" />
                      </svg>
                    )}
                  </span>
                  <span className="font-['Quicksand'] text-[10px] font-bold tracking-wide leading-tight">
                    {item.label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

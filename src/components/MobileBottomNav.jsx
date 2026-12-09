import React, { useState, useEffect, useRef } from 'react';
import { Home, UtensilsCrossed, Store, ShoppingBag, CalendarCheck } from 'lucide-react';

export default function MobileBottomNav({ currentRoute = '/', onNavigate, cartCount = 0, onOpenCart }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const items = [
    { id: 'home', label: 'Home', route: '/', Icon: Home },
    { id: 'menu', label: 'Menu', route: '/menu', Icon: UtensilsCrossed },
    { id: 'shop', label: 'Shop', route: '/shop', Icon: Store },
    { id: 'cart', label: 'Cart', badge: cartCount, Icon: ShoppingBag },
    { id: 'book', label: 'Book', route: '/reservations', Icon: CalendarCheck },
  ];

  const routeIdx = items.findIndex((it) => it.route && it.route === currentRoute);

  useEffect(() => {
    if (routeIdx !== -1) setActiveIndex(routeIdx);
    setVisible(true);
  }, [routeIdx, currentRoute]);

  useEffect(() => {
    if (cartCount > 0) setVisible(true);
  }, [cartCount]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    lastScrollY.current = Math.max(window.scrollY || 0, 0);

    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = Math.max(window.scrollY || 0, 0);
        const diff = currentY - lastScrollY.current;

        if (currentY < 40) {
          setVisible(true);
          lastScrollY.current = currentY;
        } else if (diff > 8) {
          setVisible(false);
          lastScrollY.current = currentY;
        } else if (diff < -6) {
          setVisible(true);
          lastScrollY.current = currentY;
        }

        ticking.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelect = (idx, id, itemRoute) => {
    setActiveIndex(idx);
    if (id === 'cart') {
      if (onOpenCart) onOpenCart();
    } else if (itemRoute && onNavigate) {
      onNavigate(itemRoute);
    }
  };

  const shown = mounted && visible;

  return (
    <>
      <style>{`
        .ek11-nav {
          --ek-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
          --ek-ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
          -webkit-tap-highlight-color: transparent;
          transform: ${shown ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)'};
          opacity: ${shown ? 1 : 0};
          pointer-events: ${shown ? 'auto' : 'none'};
          transition:
            transform 320ms var(--ek-ease-out),
            opacity 260ms ease;
          will-change: transform, opacity;
        }
        .ek11-pill {
          transition: transform 280ms var(--ek-ease-in-out);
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
          transform: scale(0.92);
          transition-duration: 100ms;
        }
        .ek11-icon-wrap {
          transition: transform 220ms var(--ek-ease-out);
        }
        .ek11-btn[data-active="true"] .ek11-icon-wrap {
          transform: translateY(-1px) scale(1.06);
        }
        @media (prefers-reduced-motion: reduce) {
          .ek11-nav {
            transform: none !important;
            transition: opacity 180ms ease !important;
          }
          .ek11-pill, .ek11-btn-inner, .ek11-icon-wrap {
            transition: opacity 150ms ease, color 150ms ease !important;
            transform: none !important;
          }
        }
      `}</style>

      <nav
        aria-label="Mobile Bottom Navigation"
        aria-hidden={!shown}
        className="md:hidden fixed left-3.5 right-3.5 max-w-md mx-auto z-50 ek11-nav"
        style={{ bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="relative grid grid-cols-5 items-center p-1.5 rounded-[24px] bg-[#0d142b]/92 backdrop-blur-xl border border-white/15 shadow-[0_16px_36px_-8px_rgba(13,39,98,0.5),inset_0_1px_0_rgba(255,255,255,0.14)]">
          {/* Hardware-accelerated sliding active pill */}
          <div
            aria-hidden="true"
            className="ek11-pill absolute top-1.5 bottom-1.5 left-1.5 rounded-[18px] bg-gradient-to-br from-[#E9004B] to-[#c90040] shadow-[0_6px_16px_-3px_rgba(233,0,75,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] pointer-events-none"
            style={{
              width: 'calc((100% - 12px) / 5)',
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />

          {items.map((item, idx) => {
            const isActive = activeIndex === idx;
            const { Icon } = item;
            return (
              <button
                key={item.id}
                type="button"
                tabIndex={shown ? 0 : -1}
                data-active={isActive}
                onClick={() => handleSelect(idx, item.id, item.route)}
                className={`ek11-btn relative z-10 flex flex-col items-center justify-center py-2 px-1 rounded-[18px] cursor-pointer focus:outline-none ${
                  isActive ? 'text-white' : 'text-slate-300/80 hover:text-white'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="ek11-btn-inner flex flex-col items-center gap-0.5">
                  <span className="ek11-icon-wrap relative flex items-center justify-center h-5 w-5">
                    <Icon
                      className="w-[18px] h-[18px]"
                      strokeWidth={isActive ? 2.25 : 1.85}
                      aria-hidden="true"
                    />
                    {item.badge > 0 && (
                      <span
                        className={`absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full text-[9.5px] font-bold flex items-center justify-center leading-none ring-2 ${
                          isActive
                            ? 'bg-white text-[#E9004B] ring-[#E9004B]'
                            : 'bg-[#E9004B] text-white ring-[#0d142b]'
                        }`}
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </span>
                  <span className="font-['Quicksand'] text-[10.5px] font-bold tracking-wide leading-tight">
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

import React, { useState } from 'react';
import { foodymatData } from '../data/foodymatData';

export default function Footer({ onNavigate }) {
  const { footer } = foodymatData;
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [devOpen, setDevOpen] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyToClipboard = (text, type) => {
    navigator.clipboard?.writeText(text);
    if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#1a1a2e] text-[#a0a0a0] pt-20 pb-28 md:pb-10 px-4" id="contact">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Main Footer Columns — 5 col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Col 1: Logo + Description + Contact */}
          <div className="space-y-5 lg:col-span-1">
            <img
              src="/image/logo/logo-light.svg"
              alt="Fahari Lounge Malindi"
              className="h-12 w-auto object-contain"
            />
            <p className="text-xs leading-relaxed text-[#888888]">
              {footer.description}
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-3 text-xs">
                <i className="fa-solid fa-phone text-[#E9004B]"></i>
                <a href={`tel:${footer.phone}`} className="hover:text-white transition-colors">
                  {footer.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <i className="fa-regular fa-envelope text-[#E9004B]"></i>
                <a href={`mailto:${footer.email}`} className="hover:text-white transition-colors">
                  {footer.email}
                </a>
              </div>
            </div>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-1">
              {[
                { icon: 'fa-brands fa-facebook-f', href: '#' },
                { icon: 'fa-brands fa-x-twitter', href: '#' },
                { icon: 'fa-brands fa-instagram', href: '#' },
                { icon: 'fa-brands fa-pinterest-p', href: '#' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-[#E9004B] hover:text-white hover:border-[#E9004B] transition-all text-xs"
                >
                  <i className={s.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Opening Hours */}
          <div className="space-y-4">
            <h4 className="font-['Quicksand'] font-bold text-white text-base uppercase tracking-wider border-b border-gray-700 pb-3">
              Opening Hours
            </h4>
            <div className="space-y-3 text-xs">
              {footer.hours.map((h, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="text-white font-medium">{h.days}</div>
                  <div className="text-gray-400">{h.time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Col 3: Address */}
          <div className="space-y-4">
            <h4 className="font-['Quicksand'] font-bold text-white text-base uppercase tracking-wider border-b border-gray-700 pb-3">
              Our Address
            </h4>
            <div className="flex items-start gap-2 text-xs text-gray-400">
              <i className="fa-solid fa-location-dot text-[#E9004B] mt-0.5 flex-shrink-0"></i>
              <p className="leading-relaxed">{footer.address}</p>
            </div>
          </div>

          {/* Col 4: Company Links */}
          <div className="space-y-4">
            <h4 className="font-['Quicksand'] font-bold text-white text-base uppercase tracking-wider border-b border-gray-700 pb-3">
              Company Info
            </h4>
            <ul className="space-y-2 text-xs">
              {footer.companyLinks.map((l, idx) => (
                <li key={idx}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      if (onNavigate && l.href.startsWith('/')) {
                        e.preventDefault();
                        onNavigate(l.href);
                      }
                    }}
                    className="hover:text-[#E9004B] transition-colors flex items-center gap-2 text-gray-400"
                  >
                    <i className="fa-solid fa-chevron-right text-[8px] text-gray-600"></i>
                    <span>{l.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Newsletter */}
          <div className="space-y-4 lg:col-span-1">
            <h4 className="font-['Quicksand'] font-bold text-white text-base uppercase tracking-wider border-b border-gray-700 pb-3">
              Subscribe Now
            </h4>
            <p className="text-xs text-gray-400">
              Subscribe for seasonal menus, coastal evenings, and special offers at Fahari Lounge.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950/60 border border-emerald-800 rounded-xl text-emerald-400 text-xs">
                ✓ Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-0 overflow-hidden rounded-full border border-gray-700 bg-[#1b1c20]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  required
                  className="flex-1 bg-transparent px-4 py-2.5 text-xs text-white focus:outline-none placeholder-gray-500 min-w-0"
                />
                <button
                  type="submit"
                  className="bg-[#E9004B] text-white px-5 py-2.5 text-xs font-bold font-['Quicksand'] hover:bg-[#c90040] transition-colors flex-shrink-0 rounded-full"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar with Premium Developer Badge & Dropdown */}
        <div className="pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs text-gray-500 relative">
          <p className="tracking-wide text-gray-400">{footer.copyright}</p>

          {/* Ultra-Premium Developer Badge */}
          <div className="relative">
            <button
              onClick={() => setDevOpen(!devOpen)}
              className="group relative p-[1.5px] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none shadow-[0_0_20px_rgba(233,0,75,0.25)] hover:shadow-[0_0_30px_rgba(233,0,75,0.5)]"
              aria-expanded={devOpen}
            >
              {/* Animated Conic Gradient Glow Border */}
              <span className="absolute inset-0 bg-[conic-gradient(from_0deg,#E9004B,#FF6B6B,#9B0032,#E9004B)] animate-[spin_4s_linear_infinite] opacity-90 group-hover:opacity-100"></span>

              {/* Inner Pill */}
              <span className="relative flex items-center gap-3 px-4 py-2 rounded-full bg-[#121224]/95 backdrop-blur-xl border border-white/10 text-white font-['Quicksand'] text-xs font-semibold">
                {/* Pulsing Live Radar Indicator */}
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E9004B] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E9004B] shadow-[0_0_8px_#E9004B]"></span>
                </span>

                <span className="text-gray-300 font-medium tracking-wide">
                  Designed &amp; Built by <strong className="text-white font-bold tracking-wider ml-1 bg-gradient-to-r from-white via-rose-100 to-rose-300 bg-clip-text text-transparent">Daysman Gad</strong>
                </span>

                {/* Micro Chip Badge */}
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#E9004B]/20 border border-[#E9004B]/40 text-[#E9004B] text-[10px] font-bold tracking-wider uppercase ml-1">
                  <span>Dev</span>
                  <i className={`fa-solid fa-chevron-up text-[8px] transition-transform duration-300 ${devOpen ? 'rotate-180' : ''}`}></i>
                </span>
              </span>
            </button>

            {/* Premium Animated Dropdown Card */}
            {devOpen && (
              <>
                {/* Backdrop Click Closer */}
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setDevOpen(false)}
                ></div>

                <div className="absolute right-0 bottom-full mb-3.5 w-84 sm:w-96 bg-[#0f0f20]/95 backdrop-blur-2xl border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_35px_rgba(233,0,75,0.25)] rounded-3xl p-5 z-50 animate-in fade-in zoom-in-95 duration-200">
                  {/* Glowing decorative ambient corner */}
                  <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#E9004B]/20 rounded-full blur-2xl pointer-events-none"></div>

                  {/* Header: Avatar, Name, Status */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 relative">
                    <div className="flex items-center gap-3.5">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E9004B] via-[#FF4D79] to-[#800028] p-0.5 shadow-[0_0_15px_rgba(233,0,75,0.4)] flex items-center justify-center">
                          <span className="font-['Quicksand'] font-bold text-white text-base tracking-wider">DG</span>
                        </div>
                        <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#0f0f20] shadow-[0_0_8px_#10b981]"></span>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-white font-['Quicksand'] font-bold text-base leading-tight">
                            Daysman Gad
                          </h4>
                          <i className="fa-solid fa-circle-check text-[#E9004B] text-xs" title="Verified Creator"></i>
                        </div>
                        <p className="text-[11px] text-gray-400 font-medium tracking-wide mt-0.5">
                          Full-Stack Web Developer
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      Available
                    </span>
                  </div>

                  {/* Action Contact Cards */}
                  <div className="space-y-2.5 pt-4">
                    {/* Phone Row */}
                    <div className="group relative flex items-center justify-between p-2.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-[#E9004B]/40 transition-all duration-200">
                      <a href="tel:0742630973" className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E9004B]/20 to-[#E9004B]/10 border border-[#E9004B]/30 flex items-center justify-center text-[#E9004B] group-hover:scale-105 transition-transform flex-shrink-0">
                          <i className="fa-solid fa-phone text-xs"></i>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Phone Call</span>
                          <span className="font-semibold text-white text-xs tracking-wide">0742630973</span>
                        </div>
                      </a>

                      <div className="flex items-center gap-1.5 pl-2">
                        <button
                          onClick={() => copyToClipboard('0742630973', 'phone')}
                          className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-[#E9004B] text-gray-300 hover:text-white border border-white/10 hover:border-[#E9004B] text-[11px] font-medium transition-all duration-200 flex items-center gap-1"
                          title="Copy Phone Number"
                        >
                          <i className={`fa-solid ${copiedPhone ? 'fa-check text-emerald-300' : 'fa-copy'} text-[10px]`}></i>
                          <span>{copiedPhone ? 'Copied!' : 'Copy'}</span>
                        </button>
                        <a
                          href="tel:0742630973"
                          className="px-2.5 py-1.5 rounded-xl bg-[#E9004B] hover:bg-[#c90040] text-white text-[11px] font-bold transition-all shadow-[0_0_10px_rgba(233,0,75,0.4)]"
                        >
                          Call
                        </a>
                      </div>
                    </div>

                    {/* Email Row */}
                    <div className="group relative flex items-center justify-between p-2.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-[#E9004B]/40 transition-all duration-200">
                      <a href="mailto:hamisigad77@gmail.com" className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E9004B]/20 to-[#E9004B]/10 border border-[#E9004B]/30 flex items-center justify-center text-[#E9004B] group-hover:scale-105 transition-transform flex-shrink-0">
                          <i className="fa-regular fa-envelope text-xs"></i>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Direct Email</span>
                          <span className="font-semibold text-white text-xs truncate">hamisigad77@gmail.com</span>
                        </div>
                      </a>

                      <div className="flex items-center gap-1.5 pl-2 flex-shrink-0">
                        <button
                          onClick={() => copyToClipboard('hamisigad77@gmail.com', 'email')}
                          className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-[#E9004B] text-gray-300 hover:text-white border border-white/10 hover:border-[#E9004B] text-[11px] font-medium transition-all duration-200 flex items-center gap-1"
                          title="Copy Email Address"
                        >
                          <i className={`fa-solid ${copiedEmail ? 'fa-check text-emerald-300' : 'fa-copy'} text-[10px]`}></i>
                          <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                        </button>
                        <a
                          href="mailto:hamisigad77@gmail.com"
                          className="px-2.5 py-1.5 rounded-xl bg-[#E9004B] hover:bg-[#c90040] text-white text-[11px] font-bold transition-all shadow-[0_0_10px_rgba(233,0,75,0.4)]"
                        >
                          Send
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Footer note */}
                  <div className="mt-3.5 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-400">
                    <span className="flex items-center gap-1 text-gray-400">
                      <i className="fa-solid fa-bolt text-[#E9004B] text-[10px]"></i>
                      <span>High-performance web craft</span>
                    </span>
                    <span className="text-gray-500 font-mono text-[10px]">v2.5 · 2026</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

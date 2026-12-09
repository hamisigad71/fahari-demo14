import React, { useState, useEffect } from 'react';
import { foodymatData } from '../data/foodymatData';

const BG = foodymatData.specialOffer.bgImage;

export default function SpecialOfferBanner({ onOrderNow }) {
  const targetDate = new Date('2026-07-07T12:00:00');

  const calcTime = () => {
    const diff = Math.max(0, targetDate - Date.now());
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calcTime);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calcTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  const pads = (n) => String(n).padStart(2, '0');

  const units = [
    { val: timeLeft.days,    label: 'Days' },
    { val: timeLeft.hours,   label: 'Hours' },
    { val: timeLeft.minutes, label: 'Minutes' },
    { val: timeLeft.seconds, label: 'Seconds' },
  ];

  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center left',
        backgroundRepeat: 'no-repeat',
        paddingTop: '120px',
        paddingBottom: '120px',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* MEGA SALE badge */}
      <div className="absolute top-6 left-6 md:left-16 z-20">
        <span
          className="text-white text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full"
          style={{ backgroundColor: '#E9004B', fontFamily: 'Quicksand, sans-serif' }}
        >
          Weekend Special
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
        <div className="flex flex-col md:flex-row md:items-center gap-10">

          {/* LEFT: Text + countdown */}
          <div className="flex-1 max-w-xl">

            {/* Title */}
            <h2
              className="font-bold capitalize text-white mb-1"
              style={{ fontSize: '50px', lineHeight: '62px', fontFamily: 'Quicksand, sans-serif' }}
            >
              {foodymatData.specialOffer.title}
            </h2>

            {/* Subtitle italic */}
            <p
              className="italic font-semibold text-white mb-3"
              style={{ fontSize: '18px', lineHeight: '26px', fontFamily: 'Quicksand, sans-serif' }}
            >
              {foodymatData.specialOffer.subtitle}
            </p>

            {/* Offer text — crimson red */}
            <h3
              className="font-bold uppercase mb-6"
              style={{ fontSize: '32px', lineHeight: '40px', fontFamily: 'Quicksand, sans-serif', color: '#E9004B' }}
            >
              {foodymatData.specialOffer.offer}
            </h3>

            {/* Description */}
            <p className="text-white/85 text-sm mb-8 max-w-sm leading-relaxed">
              Gather in our terracotta &amp; emerald lounge for our weekend flame-grilled platter paired with two signature coastal cocktails.
            </p>

            {/* Countdown circles */}
            <div className="flex items-center gap-4 mb-10 flex-wrap">
              {units.map((u, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className="flex items-center justify-center rounded-full mb-2"
                    style={{
                      width: '80px',
                      height: '80px',
                      border: '1px solid #E9004B',
                      fontSize: '30px',
                      fontWeight: 600,
                      color: '#E9004B',
                      fontFamily: 'Quicksand, sans-serif',
                      lineHeight: '38px',
                    }}
                  >
                    {pads(u.val)}
                  </div>
                  <span
                    className="text-white/80 uppercase tracking-wider"
                    style={{ fontSize: '11px', fontWeight: 600, fontFamily: 'Quicksand, sans-serif' }}
                  >
                    {u.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={onOrderNow}
              className="btn-primary inline-flex items-center gap-2"
              style={{ paddingLeft: '36px', paddingRight: '36px', paddingTop: '14px', paddingBottom: '14px' }}
            >
              Order Now
              <i className="fa-solid fa-arrow-right text-xs" />
            </button>
          </div>

          {/* RIGHT: Featured Fahari dish card */}
          <div className="hidden md:flex flex-1 justify-end">
            <div className="w-72 rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
              <img
                src={foodymatData.specialOffer.shapeImage}
                alt="Fahari Lounge Garden Burger & Grill"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

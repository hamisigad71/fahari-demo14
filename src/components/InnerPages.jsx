import React, { useState } from 'react';
import { foodymatData } from '../data/foodymatData';

export function ReservationSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-20 px-4 bg-[#FFF3F3]">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-pink-100 space-y-6">
        <div className="text-center space-y-2">
          <span className="top-sub-title">Book A Table</span>
          <h2 className="section-main-title">Reserve Your Seat</h2>
          <p className="text-sm text-gray-500">
            Reserve a table in Malindi or pre-order dishes for effortless dining.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
            <div className="font-['Quicksand'] font-bold text-emerald-700 text-lg">
              Reservation Confirmed!
            </div>
            <p className="text-sm text-emerald-600">
              Your table has been reserved. We look forward to hosting you at Fahari Lounge Malindi.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="btn-primary cursor-pointer"
            >
              Book Another Table
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <input type="text" required placeholder="Full Name" className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
            <input type="email" required placeholder="Email Address" className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
            <input type="tel" required placeholder="Phone Number" className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
            <select defaultValue="2 Guests" className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]">
              <option>2 Guests</option>
              <option>4 Guests</option>
              <option>6 Guests</option>
              <option>8+ Group Table</option>
            </select>
            <input type="date" required className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
            <input type="time" defaultValue="19:00" required className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
            <textarea rows={3} placeholder="Special notes or seating preference" className="sm:col-span-2 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
            <div className="sm:col-span-2 text-center pt-2">
              <button type="submit" className="btn-primary cursor-pointer">
                Confirm Reservation
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export function ContactSection() {
  const { footer } = foodymatData;
  const [sent, setSent] = useState(false);

  return (
    <section className="py-20 px-4 bg-[#FFF3F3]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-white rounded-3xl p-8 shadow-sm border border-pink-100 space-y-6">
          <span className="top-sub-title">Get In Touch</span>
          <h2 className="font-['Quicksand'] font-bold text-3xl text-[#181818]">Contact Fahari Lounge</h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Questions about group catering, quick delivery, or private events? Reach out anytime.
          </p>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-50 text-[#E9004B] flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-location-dot" />
              </div>
              <div>
                <div className="font-bold text-[#181818]">Address</div>
                <div className="text-gray-500">{footer.address}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-50 text-[#E9004B] flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-phone" />
              </div>
              <div>
                <div className="font-bold text-[#181818]">Phone</div>
                <a href={`tel:${footer.phone}`} className="text-gray-500 hover:text-[#E9004B]">{footer.phone}</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-50 text-[#E9004B] flex items-center justify-center flex-shrink-0">
                <i className="fa-regular fa-envelope" />
              </div>
              <div>
                <div className="font-bold text-[#181818]">Email</div>
                <a href={`mailto:${footer.email}`} className="text-gray-500 hover:text-[#E9004B]">{footer.email}</a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-8 shadow-sm border border-pink-100">
          <h3 className="font-['Quicksand'] font-bold text-2xl text-[#181818] mb-6">Send Us a Message</h3>
          {sent ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
              Thank you! Your message has been sent to our Malindi support desk.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" required placeholder="Your Name" className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
                <input type="email" required placeholder="Email Address" className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
              </div>
              <input type="text" placeholder="Subject" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
              <textarea rows={4} required placeholder="Write your message..." className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#E9004B]" />
              <button type="submit" className="btn-primary cursor-pointer">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

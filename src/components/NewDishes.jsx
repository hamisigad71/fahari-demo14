import React, { useState, useEffect } from 'react';
import { foodymatData } from '../data/foodymatData';
import useScrollAnim from '../hooks/useScrollAnim';

export default function NewDishes({ onAddToCart, filter }) {
  const { newDishes } = foodymatData;
  const [activeTab, setActiveTab] = useState('all');
  const [queryText, setQueryText] = useState(filter?.query || '');
  const [customCategory, setCustomCategory] = useState('');
  const sectionRef = useScrollAnim();

  const filterTabs = [
    { id: 'all', label: 'All' },
    { id: 'starters', label: 'Starters' },
    { id: 'steaks', label: 'Steaks' },
    { id: 'pasta', label: 'Pasta' },
    { id: 'cocktails', label: 'Cocktails' }
  ];

  useEffect(() => {
    const incomingCat = (filter?.category || '').trim();
    const incomingQuery = (filter?.query || '').trim();
    setQueryText(incomingQuery);
    if (!incomingCat) {
      setActiveTab('all');
      setCustomCategory('');
      return;
    }
    const lower = incomingCat.toLowerCase();
    const matchedTab = filterTabs.find((t) => t.id === lower || t.label.toLowerCase() === lower);
    if (matchedTab) {
      setActiveTab(matchedTab.id);
      setCustomCategory('');
    } else {
      setActiveTab('all');
      setCustomCategory(incomingCat);
    }
  }, [filter?.category, filter?.query]);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setCustomCategory('');
  };

  const resetFilters = () => {
    setActiveTab('all');
    setQueryText('');
    setCustomCategory('');
  };

  const filteredDishes = newDishes.filter((d) => {
    if (activeTab !== 'all' && d.category.toLowerCase() !== activeTab) {
      return false;
    }
    if (customCategory) {
      const catLower = customCategory.toLowerCase();
      const hit =
        d.category.toLowerCase().includes(catLower) ||
        d.title.toLowerCase().includes(catLower) ||
        d.description.toLowerCase().includes(catLower);
      if (!hit) return false;
    }
    if (queryText) {
      const qLower = queryText.toLowerCase();
      const hit =
        d.category.toLowerCase().includes(qLower) ||
        d.title.toLowerCase().includes(qLower) ||
        d.description.toLowerCase().includes(qLower);
      if (!hit) return false;
    }
    return true;
  });

  return (
    <section className="py-24 px-4 bg-white" id="menu">
      <div className="max-w-7xl mx-auto space-y-10" ref={sectionRef}>
        {/* Section Title */}
        <div className="text-center space-y-2">
          <div data-wow-delay="200">
            <span className="top-sub-title">Chef Recommends</span>
          </div>
          <h2 className="section-main-title" data-wow-delay="300">
            Fahari Kitchen &amp; Bar
          </h2>
          <p className="text-sm text-gray-500 max-w-xl mx-auto" data-wow-delay="400">
            From heirloom starters and hand-rolled truffle pasta to open-flame grill cuts and botanical cocktails.
          </p>
          <div className="w-16 h-1 bg-[#E9004B] mx-auto rounded-full mt-3" data-wow-delay="500"></div>
        </div>

        {/* Filter Tabs — pill shape, single line on phone view */}
        <div className="flex flex-nowrap items-center justify-center gap-1.5 sm:gap-3 overflow-x-auto no-scrollbar max-w-full px-1 py-1" data-wow-delay="300">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`px-3.5 sm:px-6 py-1.5 sm:py-2 rounded-full font-['Quicksand'] font-bold text-xs sm:text-sm transition-all duration-300 whitespace-nowrap flex-shrink-0 cursor-pointer ${
                activeTab === tab.id && !customCategory
                  ? 'bg-[#E9004B] text-white shadow-lg shadow-pink-500/25'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {(queryText || customCategory) && (
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-['Quicksand']">
            <span className="px-3 py-1.5 rounded-full bg-pink-50 text-[#E9004B] font-bold">
              {customCategory ? `Category: ${customCategory}` : `Search: "${queryText}"`}
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold cursor-pointer"
            >
              Clear Filter
            </button>
          </div>
        )}

        {/* Dishes Grid — 4 columns, fmp-layout2 style */}
        {filteredDishes.length === 0 ? (
          <div className="text-center py-12 px-4 bg-gray-50 rounded-2xl border border-gray-100">
            <p className="text-gray-600 font-['Quicksand'] font-bold text-base mb-4">
              No dishes matched "{customCategory || queryText}" in this quick filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-primary !text-xs cursor-pointer"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredDishes.map((dish, idx) => (
            <div
              key={dish.id}
              data-wow-delay={200 + idx * 80}
              className="bg-white rounded-2xl border border-gray-100 p-3 sm:p-5 shadow-sm foodymat-card flex flex-col justify-between group hover:border-pink-100 h-full"
            >
              <div className="space-y-2.5 sm:space-y-4">
                {/* Dish image — full square across all screen sizes */}
                <div className="flex items-center justify-center">
                  <div className="w-full aspect-square rounded-xl border-2 border-gray-100 overflow-hidden bg-pink-50 flex items-center justify-center group-hover:border-[#E9004B] transition-colors duration-300">
                    <img
                      src={dish.image}
                      alt={dish.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400 font-bold">
                    {dish.category}
                  </div>
                  <h3 className="font-['Quicksand'] font-bold text-sm sm:text-lg text-[#181818] group-hover:text-[#E9004B] transition-colors mt-0.5 leading-snug line-clamp-1">
                    {dish.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </div>

              {/* Price & Add to Cart */}
              <div className="pt-2.5 mt-2.5 sm:pt-4 sm:mt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-2">
                <span className="font-['Quicksand'] font-bold text-sm sm:text-lg text-[#E9004B] whitespace-nowrap">
                  KSh {dish.price.toLocaleString()}
                </span>
                <button
                  onClick={() => onAddToCart(dish)}
                  className="w-full sm:w-auto justify-center px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-pink-50 text-[#E9004B] hover:bg-[#E9004B] hover:text-white font-['Quicksand'] font-bold text-[11px] sm:text-xs transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <i className="fa-solid fa-basket-shopping"></i>
                  <span>Add To Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}

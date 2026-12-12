import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cake, Check, Phone, UtensilsCrossed, Croissant } from 'lucide-react';
import { BUSINESS_INFO, MENU_CONTENT } from '../data/siteContent';

const FILTER_TABS = ['All', 'Cafe Lunch', 'Bakery'];

export default function MenuPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredCategories =
    activeFilter === 'All'
      ? MENU_CONTENT.categories
      : MENU_CONTENT.categories.filter((item) => item.category === activeFilter);

  return (
    <div>
      {/* Menu Page Header */}
      <section className="bg-gradient-to-b from-[#FAF5EC] to-[#FDFBF7] border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A66E24]">
            Freshly Prepared Every Day
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#2A1A10] mt-2">
            Cafe Lunch &amp; Bakery Menu
          </h1>
          <p className="text-base sm:text-lg text-[#5C4433] max-w-2xl mx-auto leading-relaxed mt-4">
            {MENU_CONTENT.intro}
          </p>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter menu categories"
            className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-[#F5EFE6] border border-[#E8DFD3] mt-8"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#3B2314] text-[#FDFBF7] shadow-xs'
                      : 'text-[#5C4433] hover:text-[#2A1A10]'
                  }`}
                >
                  {tab === 'All' ? 'All Offerings' : tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Category Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {filteredCategories.map((section) => {
            const isLunch = section.category === 'Cafe Lunch';
            return (
              <article
                key={section.id}
                className="flex flex-col h-full rounded-3xl bg-white border border-[#E8DFD3] overflow-hidden shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5EFE6]">
                  <img
                    src={section.image}
                    alt={section.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2A1A10]/85 backdrop-blur-sm text-[#FDFBF7] text-xs font-semibold">
                    {isLunch ? (
                      <UtensilsCrossed className="w-3.5 h-3.5 text-[#E3B469]" aria-hidden="true" />
                    ) : (
                      <Croissant className="w-3.5 h-3.5 text-[#E3B469]" aria-hidden="true" />
                    )}
                    <span>{section.category}</span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#A66E24]">
                      {section.badge}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2A1A10] mt-1.5">
                    {section.itemType}
                  </h2>

                  <p className="text-sm sm:text-base text-[#5C4433] leading-relaxed mt-2 pb-5 border-b border-[#F5EFE6]">
                    {section.description}
                  </p>

                  {/* Curated Daily Selections */}
                  <ul className="divide-y divide-[#F5EFE6] mt-2 flex-1">
                    {section.featuredItems.map((item) => (
                      <li key={item.name} className="py-3.5 flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-[#F5EFE6] text-[#A66E24] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold text-[#2A1A10]">{item.name}</h3>
                          <p className="text-xs text-[#6E5442] leading-relaxed mt-0.5">
                            {item.note}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Summary Menu Table (Quick Overview) */}
        <div className="mt-14 rounded-3xl bg-[#F5EFE6] border border-[#E8DFD3] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#2A1A10]">
                At-a-Glance Daily Menu Guide
              </h2>
              <p className="text-sm text-[#5C4433]">
                Prepared fresh every morning in our Clayton kitchen.
              </p>
            </div>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E8DFD3] text-sm font-semibold text-[#3B2314] hover:bg-[#FAF5EC] transition-colors self-start sm:self-auto"
            >
              <Phone className="w-4 h-4 text-[#C68B3C]" aria-hidden="true" />
              <span>Call for Daily Specials: {BUSINESS_INFO.phone}</span>
            </a>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E8DFD3] bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF5EC] border-b border-[#E8DFD3] text-xs uppercase tracking-wider text-[#6E5442]">
                  <th className="py-3.5 px-5 font-semibold">Category</th>
                  <th className="py-3.5 px-5 font-semibold">Item Type</th>
                  <th className="py-3.5 px-5 font-semibold">What We Serve</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EFE6] text-sm">
                {MENU_CONTENT.categories.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FDFBF7] transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#A66E24] whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="py-4 px-5 font-semibold text-[#2A1A10] whitespace-nowrap">
                      {row.itemType}
                    </td>
                    <td className="py-4 px-5 text-[#5C4433]">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Custom Cake Cross-Promotion */}
        <div className="mt-12 rounded-3xl bg-[#2A1A10] text-[#FDFBF7] px-6 py-9 sm:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3B469]">
              Celebrating Something Special?
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              Planning a Wedding, Birthday, or Milestone Event?
            </h2>
            <p className="text-sm text-[#E8DFD3]/85">
              Use our interactive Custom Cake Order Inquiry Builder to share your flavors, tier
              size, and inspiration photos.
            </p>
          </div>
          <Link
            to="/custom-cakes"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C68B3C] hover:bg-[#A66E24] text-white font-semibold text-sm transition-colors shrink-0"
          >
            <Cake className="w-4 h-4" aria-hidden="true" />
            <span>Inquire About a Custom Cake</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

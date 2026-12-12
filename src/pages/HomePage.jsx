import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cake,
  Coffee,
  Heart,
  MapPin,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { BUSINESS_INFO, HOME_CONTENT } from '../data/siteContent';

const PILLAR_ICONS = [Heart, Coffee, Cake];

export default function HomePage() {
  const { hero, story, highlights } = HOME_CONTENT;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EC] to-[#FDFBF7] border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Text Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5EFE6] border border-[#E3B469]/50 text-[#8C5A2B] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#C68B3C]" aria-hidden="true" />
                <span>{hero.badge}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2A1A10] leading-[1.08] tracking-tight">
                {hero.title}
              </h1>

              <p className="text-base sm:text-lg text-[#5C4433] leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {hero.subtitle}
              </p>

              {/* Hero CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#3B2314] hover:bg-[#2A1A10] text-[#FDFBF7] font-semibold text-sm sm:text-base shadow-sm transition-all"
                >
                  <UtensilsCrossed className="w-4 h-4 text-[#E3B469]" aria-hidden="true" />
                  <span>{hero.primaryCta}</span>
                </Link>
                <Link
                  to="/custom-cakes"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C68B3C] hover:bg-[#A66E24] text-white font-semibold text-sm sm:text-base shadow-sm transition-all"
                >
                  <Cake className="w-4 h-4" aria-hidden="true" />
                  <span>{hero.secondaryCta}</span>
                </Link>
              </div>

              {/* Local Address & Phone Quick Strip */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-6 text-xs sm:text-sm text-[#6E5442]">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#2A1A10] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C68B3C] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.streetAddress}, Clayton, NC</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#3B2314] hover:text-[#A66E24] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C68B3C] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Hero Image Column */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl ring-1 ring-[#3B2314]/10 bg-[#F5EFE6]">
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  className="w-full aspect-[4/3] lg:aspect-[4/4.3] object-cover"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#2A1A10]/88 backdrop-blur-md text-[#FDFBF7] px-5 py-4 border border-[#E3B469]/25">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#E3B469] font-semibold">
                        Morning &amp; Lunch Daily
                      </p>
                      <p className="font-serif text-lg font-semibold leading-snug mt-0.5">
                        Croissants, Paninis &amp; Custom Cakes
                      </p>
                    </div>
                    <Link
                      to="/menu"
                      aria-label="Go to Menu"
                      className="w-10 h-10 rounded-full bg-[#C68B3C] hover:bg-[#A66E24] text-white flex items-center justify-center shrink-0 transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Offerings Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66E24]">
              Crafted Every Day
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2A1A10]">
              From Morning Pastries to Custom Celebrations
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B2314] hover:text-[#A66E24] transition-colors shrink-0"
          >
            <span>See Full Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col h-full rounded-2xl bg-white border border-[#E8DFD3] overflow-hidden shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#F5EFE6]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col flex-1 p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#A66E24]">
                  {item.category}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#2A1A10] mt-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C4433] leading-relaxed mt-2.5 mb-6">
                  {item.description}
                </p>
                <div className="mt-auto pt-4 border-t border-[#F5EFE6]">
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B2314] group-hover:text-[#A66E24] transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-[#F5EFE6] border-y border-[#E8DFD3] py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A66E24]">
              {story.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A1A10] leading-tight">
              {story.title}
            </h2>
            <p className="text-base sm:text-lg text-[#3B2314]/90 leading-relaxed pt-2">
              {story.copy}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {story.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="bg-[#FDFBF7] rounded-2xl p-6 sm:p-7 border border-[#E8DFD3] shadow-xs flex flex-col items-start"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#3B2314] text-[#E3B469] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#2A1A10]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#5C4433] leading-relaxed mt-2">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visit & Custom Cake CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-3xl bg-[#2A1A10] text-[#FDFBF7] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3 text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3B469]">
                Visit Us in Clayton, NC
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                Stop By for Lunch or Plan Your Next Celebration Cake
              </h2>
              <p className="text-sm sm:text-base text-[#E8DFD3]/85 max-w-xl mx-auto lg:mx-0">
                Located at {BUSINESS_INFO.address}. Call us at {BUSINESS_INFO.phone} or send your
                custom cake design details online.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center justify-center lg:justify-end gap-3.5">
              <Link
                to="/custom-cakes"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C68B3C] hover:bg-[#A66E24] text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <Cake className="w-4 h-4" aria-hidden="true" />
                <span>Inquire About a Custom Cake</span>
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#E3B469]/50 hover:bg-[#3B2314] text-[#FDFBF7] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#E3B469]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

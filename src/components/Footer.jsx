import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS_INFO } from '../data/siteContent';

const CURRENT_YEAR = new Date().getFullYear();

function SocialIcon({ name }) {
  if (name === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (name === 'Facebook') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = CURRENT_YEAR;

  return (
    <footer className="bg-[#2A1A10] text-[#FDFBF7] border-t border-[#4B3121]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Column 1: Brand & Story Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <Logo variant="light" />
            </Link>
            <p className="text-sm text-[#E8DFD3]/85 leading-relaxed max-w-sm">
              Family-owned and operated in Clayton, North Carolina. Freshly baked pastries,
              savory lunch paninis, homemade soups, and custom celebration cakes crafted with
              a personal touch.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#E3B469] tracking-wide">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-[#E8DFD3]/90 hover:text-white transition-colors inline-block"
                >
                  Home &amp; Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="text-[#E8DFD3]/90 hover:text-white transition-colors inline-block"
                >
                  Cafe Lunch &amp; Bakery Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/custom-cakes"
                  className="text-[#E8DFD3]/90 hover:text-white transition-colors inline-block"
                >
                  Custom Cake Inquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Visit & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#E3B469] tracking-wide">
              Visit &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#E8DFD3]/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C68B3C] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors leading-relaxed"
                >
                  {BUSINESS_INFO.streetAddress}
                  <br />
                  {BUSINESS_INFO.cityStateZip}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C68B3C] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-white font-semibold transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C68B3C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 text-xs text-[#E8DFD3]/80">
                  {BUSINESS_INFO.hours.map((item) => (
                    <div key={item.days}>
                      <span className="font-semibold text-[#FDFBF7]">{item.days}:</span>{' '}
                      {item.time}
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Handles */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#E3B469] tracking-wide">
              Follow {BUSINESS_INFO.socialHandle}
            </h3>
            <p className="text-xs text-[#E8DFD3]/75 leading-relaxed">
              See daily pastry drops, seasonal cafe soups, and our latest custom cake creations.
            </p>
            <div className="flex flex-col gap-2.5">
              {BUSINESS_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#3B2314]/80 hover:bg-[#3B2314] border border-[#4B3121] text-sm text-[#FDFBF7] transition-colors group"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span className="text-[#E3B469]">
                      <SocialIcon name={social.name} />
                    </span>
                    <span className="font-medium">{social.name}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#E8DFD3]/75 group-hover:text-white">
                    <span>{social.handle}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-7 border-t border-[#4B3121] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DFD3]/70">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Serving Clayton, NC &amp; Johnston County · {BUSINESS_INFO.address}
          </p>
        </div>
      </div>
    </footer>
  );
}

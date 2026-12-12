import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Cake } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS_INFO } from '../data/siteContent';

const NAV_LINKS = [
  { to: '/', label: 'Home & Story', end: true },
  { to: '/menu', label: 'Cafe & Bakery Menu', end: false },
  { to: '/custom-cakes', label: 'Custom Cakes', end: false },
];

export default function Navbar() {
  const [openForPath, setOpenForPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 border-b border-[#E8DFD3] bg-[#FDFBF7]/95 backdrop-blur-md ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      {/* Top Info Strip (Desktop) */}
      <div className="hidden md:block bg-[#2A1A10] text-[#F5EFE6] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#C68B3C] shrink-0" aria-hidden="true" />
            <span className="truncate">{BUSINESS_INFO.address}</span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <span className="text-[#E8DFD3]/90">Tue–Fri 7am–5pm · Sat 8am–4pm</span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#E3B469] hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3" aria-hidden="true" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B3C] rounded-lg py-1"
            aria-label="Clayton Bakery & Cafe Home"
          >
            <Logo variant="dark" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `px-3.5 lg:px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? 'bg-[#3B2314] text-[#FDFBF7] shadow-xs'
                      : 'text-[#3B2314]/85 hover:text-[#2A1A10] hover:bg-[#F5EFE6]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B2314] hover:text-[#A66E24] transition-colors whitespace-nowrap px-2 py-1.5"
            >
              <Phone className="w-4 h-4 text-[#C68B3C]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <Link
              to="/custom-cakes"
              className="inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full bg-[#C68B3C] hover:bg-[#A66E24] text-white text-sm font-semibold shadow-xs transition-colors whitespace-nowrap"
            >
              <Cake className="w-4 h-4" aria-hidden="true" />
              <span>Cake Inquiry</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E8DFD3] bg-white text-[#2A1A10] hover:bg-[#F5EFE6] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-[#E8DFD3] bg-[#FDFBF7] shadow-lg"
        >
          <div className="px-4 py-4 space-y-2">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#3B2314] text-[#FDFBF7]'
                        : 'text-[#2A1A10] hover:bg-[#F5EFE6]'
                    }`
                  }
                >
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="pt-3 mt-3 border-t border-[#E8DFD3] space-y-3">
              <Link
                to="/custom-cakes"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C68B3C] hover:bg-[#A66E24] text-white text-sm font-semibold transition-colors"
              >
                <Cake className="w-4 h-4" aria-hidden="true" />
                <span>Inquire About a Custom Cake</span>
              </Link>

              <div className="flex flex-col gap-2 px-2 pt-1 text-xs text-[#5C4433]">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#3B2314]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C68B3C]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phone}</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 leading-relaxed"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C68B3C] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.address}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

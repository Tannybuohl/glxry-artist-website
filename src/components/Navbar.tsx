import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/artist';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/music', label: 'Music', end: false },
  { to: '/about', label: 'About', end: false },
  { to: '/connect', label: 'Connect', end: false },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#FFF8F6]/15 bg-[#400F07]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-2xl font-semibold tracking-[0.06em] text-[#FFF8F6] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85"
        >
          {ARTIST_PROFILE.name}
        </Link>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-sm tracking-wide whitespace-nowrap shrink-0 pb-0.5 transition-colors duration-150 border-b ${
                  isActive
                    ? 'text-[#FFF8F6] border-[#FFF8F6]'
                    : 'text-[#FFF8F6]/75 border-transparent hover:text-[#FFF8F6] hover:border-[#FFF8F6]/40'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Hamburger Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ARTIST_PROFILE.bandlabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 border border-[#FFF8F6]/35 bg-[#FFF8F6] px-4 py-2 text-xs font-medium text-[#400F07] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFF8F6]/90"
          >
            <span>BandLab</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#FFF8F6]/20 text-[#FFF8F6] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer (<768px) */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#FFF8F6]/15 bg-[#2B0904] px-4 py-5 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center justify-between border-b border-[#FFF8F6]/10 px-2 text-base transition-colors ${
                    isActive
                      ? 'text-[#FFF8F6] font-medium'
                      : 'text-[#FFF8F6]/75 hover:text-[#FFF8F6]'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-mono-meta text-xs text-[#FFF8F6]/50">
                  {item.to}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 flex items-center gap-3">
            <a
              href={ARTIST_PROFILE.bandlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#FFF8F6] px-4 py-2 text-sm font-medium text-[#400F07] whitespace-nowrap"
            >
              <span>Listen on BandLab</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

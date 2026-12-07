import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/artist';

export function Footer() {
  return (
    <footer className="border-t border-[#FFF8F6]/15 bg-[#2B0904]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div>
            <p className="font-display text-3xl font-semibold tracking-[0.04em] text-[#FFF8F6]">
              {ARTIST_PROFILE.name}
            </p>
            <p className="mt-2 text-sm text-[#FFF8F6]/70">
              {ARTIST_PROFILE.locationShort}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link
              to="/"
              className="text-[#FFF8F6]/75 hover:text-[#FFF8F6] transition-colors whitespace-nowrap"
            >
              Home
            </Link>
            <Link
              to="/music"
              className="text-[#FFF8F6]/75 hover:text-[#FFF8F6] transition-colors whitespace-nowrap"
            >
              Music
            </Link>
            <Link
              to="/about"
              className="text-[#FFF8F6]/75 hover:text-[#FFF8F6] transition-colors whitespace-nowrap"
            >
              About
            </Link>
            <Link
              to="/connect"
              className="text-[#FFF8F6]/75 hover:text-[#FFF8F6] transition-colors whitespace-nowrap"
            >
              Connect
            </Link>
          </nav>

          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex flex-wrap items-center gap-5 text-sm">
              <a
                href={ARTIST_PROFILE.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#FFF8F6] hover:text-[#FFF8F6]/75 transition-colors whitespace-nowrap"
              >
                <span>BandLab ({ARTIST_PROFILE.bandlabHandle})</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={ARTIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#FFF8F6] hover:text-[#FFF8F6]/75 transition-colors whitespace-nowrap"
              >
                <span>Instagram ({ARTIST_PROFILE.instagramHandle})</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="font-mono-meta text-xs text-[#FFF8F6]/55">
              © 2026 GLXRY
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

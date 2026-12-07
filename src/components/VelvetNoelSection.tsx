import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTIST_PROFILE, VELVET_NOEL } from '../data/artist';
import { useBandLabCatalog } from '../context/BandLabContext';
import { TrackPlayerCard } from './TrackPlayerCard';

export function VelvetNoelSection() {
  const { catalog } = useBandLabCatalog();
  const [coverFailed, setCoverFailed] = useState(false);

  const tracks = catalog.velvetNoelTracks;

  return (
    <section
      aria-labelledby="velvet-noel-heading"
      className="bg-[#0F2B20] border-y border-[#FFF8F6]/20 text-[#FFF8F6]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="gsap-reveal grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Album Cover & Curatorial Description */}
          <div className="lg:col-span-5">
            <p className="font-mono-meta text-xs tracking-wider text-[#FFF8F6]/70">
              {VELVET_NOEL.edition} · {VELVET_NOEL.releaseDate}
            </p>

            <h2
              id="velvet-noel-heading"
              className="mt-3 font-display text-4xl font-semibold leading-tight text-[#FFF8F6] sm:text-5xl"
            >
              {VELVET_NOEL.title}
            </h2>

            <div className="mt-6 aspect-square max-w-sm overflow-hidden border border-[#FFF8F6]/25 bg-[#091D15]">
              {!coverFailed ? (
                <img
                  src={VELVET_NOEL.coverUrl}
                  alt="Mahogany Cream: Velvet Noel album cover"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-center font-display text-2xl text-[#FFF8F6]/70">
                  {VELVET_NOEL.title}
                </div>
              )}
            </div>

            <blockquote className="mt-6 max-w-md border-t border-[#FFF8F6]/20 pt-5 text-base leading-relaxed text-[#FFF8F6]/90">
              {VELVET_NOEL.description}
            </blockquote>

            <div className="mt-6">
              <a
                href={ARTIST_PROFILE.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#FFF8F6]/40 px-5 py-2.5 text-sm font-medium text-[#FFF8F6] transition-colors hover:bg-[#FFF8F6] hover:text-[#0F2B20]"
              >
                <span>Open on BandLab</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Strictly 3 Confirmed Velvet Noel Tracks */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-baseline justify-between border-b border-[#FFF8F6]/20 pb-3">
              <p className="font-display text-2xl font-medium text-[#FFF8F6]">
                Deluxe Tracklist
              </p>
              <span className="font-mono-meta text-xs text-[#FFF8F6]/65">
                3 Tracks
              </span>
            </div>

            <div className="space-y-4">
              {tracks.map((track, idx) => (
                <TrackPlayerCard
                  key={track.id}
                  track={track}
                  index={idx}
                  variant="pine"
                  showVelvetStats
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

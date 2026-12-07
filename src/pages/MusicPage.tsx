import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTIST_PROFILE, OTHER_RELEASES, VELVET_NOEL } from '../data/artist';
import { useBandLabCatalog } from '../context/BandLabContext';
import { useAudioPlayer } from '../context/AudioPlayerContext';
import { useGsapReveal } from '../hooks/useGsapReveal';
import { VelvetNoelSection } from '../components/VelvetNoelSection';
import { TrackPlayerCard } from '../components/TrackPlayerCard';

export function MusicPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const { catalog } = useBandLabCatalog();
  const { autoScrollEnabled, setAutoScrollEnabled } = useAudioPlayer();

  useGsapReveal(pageRef, []);

  const topTracks = catalog.topTracks;
  const catalogTracks = catalog.catalogTracks;

  return (
    <div ref={pageRef}>
      {/* Section 1: Music Archive Editorial Header */}
      <section className="border-b border-[#FFF8F6]/15 bg-[#2B0904]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="gsap-hero font-mono-meta text-xs text-[#FFF8F6]/65">
                {ARTIST_PROFILE.name} · BandLab Catalogue
              </p>
              <h1 className="gsap-hero mt-3 font-display text-5xl font-semibold text-[#FFF8F6] sm:text-6xl">
                Music & Discography
              </h1>
              <p className="gsap-hero mt-4 max-w-2xl text-sm leading-relaxed text-[#FFF8F6]/80 sm:text-base">
                Tracks stream directly from BandLab. As a track card scrolls into focus, playback begins automatically while pausing the previous track.
              </p>
            </div>

            <div className="gsap-hero flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setAutoScrollEnabled(!autoScrollEnabled)}
                className="min-h-[44px] border border-[#FFF8F6]/35 px-4 py-2.5 font-mono-meta text-xs text-[#FFF8F6] transition-colors hover:bg-[#FFF8F6]/10 whitespace-nowrap"
              >
                {autoScrollEnabled
                  ? 'Scroll Autoplay: Enabled'
                  : 'Scroll Autoplay: Paused'}
              </button>
              <a
                href={ARTIST_PROFILE.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#FFF8F6] px-5 py-2.5 text-xs font-medium text-[#400F07] transition-colors hover:bg-[#FFF8F6]/90 whitespace-nowrap"
              >
                <span>Open BandLab Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Velvet Noel Deluxe Feature (Deep-Pine Green Exclusive Section) */}
      <VelvetNoelSection />

      {/* Section 3: Top Tracks in Profile Order */}
      <section
        aria-labelledby="music-top-tracks-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="gsap-reveal border-b border-[#FFF8F6]/15 pb-5">
          <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
            Profile Order
          </p>
          <h2
            id="music-top-tracks-heading"
            className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6] sm:text-5xl"
          >
            Top Tracks
          </h2>
        </div>

        <div className="gsap-stagger-group mt-8 space-y-4">
          {topTracks.map((track, idx) => (
            <div key={track.id} className="gsap-stagger-item">
              <TrackPlayerCard track={track} index={idx} />
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Verified Full Track Catalogue */}
      <section
        aria-labelledby="music-full-tracks-heading"
        className="border-t border-[#FFF8F6]/15 bg-[#2B0904]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal flex flex-wrap items-baseline justify-between gap-4 border-b border-[#FFF8F6]/15 pb-5">
            <div>
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                {ARTIST_PROFILE.stats.totalTracks} Tracks Total on BandLab
              </p>
              <h2
                id="music-full-tracks-heading"
                className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6] sm:text-5xl"
              >
                Verified Track Catalogue
              </h2>
            </div>
            <span className="font-mono-meta text-xs text-[#FFF8F6]/60">
              {catalogTracks.length} Featured Selections
            </span>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {catalogTracks.map((track, idx) => (
              <TrackPlayerCard
                key={track.id}
                track={track}
                index={idx + 3}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Discography & Releases Timeline (Name + Date Only) */}
      <section
        aria-labelledby="music-releases-heading"
        className="border-t border-[#FFF8F6]/15 bg-[#400F07]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                Chronology
              </p>
              <h2
                id="music-releases-heading"
                className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6]"
              >
                Releases Timeline
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FFF8F6]/75">
                Albums and EPs listed with verified titles and release dates.
              </p>
            </div>

            <ol className="gsap-stagger-group divide-y divide-[#FFF8F6]/15 border-y border-[#FFF8F6]/15 lg:col-span-8">
              <li className="gsap-stagger-item flex flex-wrap items-baseline justify-between gap-3 py-4">
                <div>
                  <span className="font-display text-2xl font-medium text-[#FFF8F6]">
                    {VELVET_NOEL.title}
                  </span>
                  <span className="ml-3 font-mono-meta text-xs text-[#FFF8F6]/60">
                    {VELVET_NOEL.edition}
                  </span>
                </div>
                <time className="font-mono-meta text-xs text-[#FFF8F6]/75">
                  {VELVET_NOEL.releaseDate}
                </time>
              </li>

              {OTHER_RELEASES.map((release) => (
                <li
                  key={`${release.title}-${release.date}`}
                  className="gsap-stagger-item flex flex-wrap items-baseline justify-between gap-3 py-4"
                >
                  <div>
                    <span className="font-display text-2xl font-medium text-[#FFF8F6]">
                      {release.title}
                    </span>
                    {release.kind && (
                      <span className="ml-3 font-mono-meta text-xs text-[#FFF8F6]/60">
                        {release.kind}
                      </span>
                    )}
                  </div>
                  <time className="font-mono-meta text-xs text-[#FFF8F6]/75">
                    {release.date}
                  </time>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Section 6: Verified Collaborators & BandLab Full Archive Link */}
      <section
        aria-labelledby="music-collaborators-heading"
        className="border-t border-[#FFF8F6]/15 bg-[#4A1209]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                Featured Voices
              </p>
              <h2
                id="music-collaborators-heading"
                className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6]"
              >
                Collaborators
              </h2>
            </div>

            <div className="gsap-stagger-group grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
              {ARTIST_PROFILE.collaborators.map((name) => (
                <div
                  key={name}
                  className="gsap-stagger-item border border-[#FFF8F6]/20 bg-[#400F07] p-4"
                >
                  <p className="font-display text-xl font-medium text-[#FFF8F6]">
                    {name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

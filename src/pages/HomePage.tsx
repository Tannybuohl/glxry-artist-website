import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/artist';
import { useBandLabCatalog } from '../context/BandLabContext';
import { useGsapReveal } from '../hooks/useGsapReveal';
import { VelvetNoelSection } from '../components/VelvetNoelSection';
import { TrackPlayerCard } from '../components/TrackPlayerCard';

export function HomePage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const { catalog } = useBandLabCatalog();
  const [bannerFailed, setBannerFailed] = useState(false);
  const [profileFailed, setProfileFailed] = useState(false);

  useGsapReveal(pageRef, []);

  const topTracks = catalog.topTracks;

  return (
    <div ref={pageRef}>
      {/* Section 1: Editorial Hero with Banner & Profile Photo */}
      <section className="relative overflow-hidden border-b border-[#FFF8F6]/15 bg-[#2B0904]">
        {!bannerFailed && (
          <img
            src={ARTIST_PROFILE.bannerPhoto}
            alt="GLXRY BandLab profile banner"
            referrerPolicy="no-referrer"
            onError={() => setBannerFailed(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#400F07]/75 via-[#400F07]/85 to-[#400F07]"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="gsap-hero font-mono-meta text-xs tracking-wider text-[#FFF8F6]/75">
                  {ARTIST_PROFILE.role} · {ARTIST_PROFILE.location}
                </p>

                <h1 className="gsap-hero mt-4 font-display text-6xl font-semibold tracking-tight text-[#FFF8F6] sm:text-7xl lg:text-8xl">
                  {ARTIST_PROFILE.name}
                </h1>

                <blockquote className="gsap-hero mt-6 max-w-xl border-t border-[#FFF8F6]/20 pt-5 font-display text-2xl italic leading-snug text-[#FFF8F6]/95 sm:text-3xl">
                  {ARTIST_PROFILE.bioQuote}
                </blockquote>
              </div>

              <div className="gsap-hero mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/music"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#FFF8F6] px-6 py-3 text-sm font-medium text-[#400F07] transition-colors hover:bg-[#FFF8F6]/90 whitespace-nowrap"
                >
                  <span>Listen to Catalogue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={ARTIST_PROFILE.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#FFF8F6]/35 px-6 py-3 text-sm font-medium text-[#FFF8F6] transition-colors hover:bg-[#FFF8F6]/10 whitespace-nowrap"
                >
                  <span>BandLab {ARTIST_PROFILE.bandlabHandle}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="gsap-hero lg:col-span-5">
              <div className="aspect-[4/5] w-full max-w-md overflow-hidden border border-[#FFF8F6]/20 bg-[#2B0904] lg:ml-auto lg:h-full lg:aspect-auto lg:min-h-[380px]">
                {!profileFailed ? (
                  <img
                    src={ARTIST_PROFILE.profilePhoto}
                    alt="GLXRY official profile portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setProfileFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-8 font-display text-4xl text-[#FFF8F6]/60">
                    {ARTIST_PROFILE.name}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Velvet Noel Deluxe Feature (Deep-Pine Green Exclusive Section) */}
      <VelvetNoelSection />

      {/* Section 3: Top Tracks Preview with Inline Players */}
      <section
        aria-labelledby="home-top-tracks-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="gsap-reveal flex flex-wrap items-end justify-between gap-4 border-b border-[#FFF8F6]/15 pb-5">
          <div>
            <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
              Profile Selection · Inline BandLab Audio
            </p>
            <h2
              id="home-top-tracks-heading"
              className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6] sm:text-5xl"
            >
              Top Tracks
            </h2>
          </div>

          <Link
            to="/music"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm text-[#FFF8F6] hover:text-[#FFF8F6]/75 transition-colors whitespace-nowrap"
          >
            <span>View all tracks</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="gsap-stagger-group mt-8 space-y-4">
          {topTracks.map((track, idx) => (
            <div key={track.id} className="gsap-stagger-item">
              <TrackPlayerCard track={track} index={idx} />
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Genres Editorial Index */}
      <section
        aria-labelledby="home-genres-heading"
        className="border-t border-[#FFF8F6]/15 bg-[#2B0904]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono-meta text-xs text-[#FFF8F6]/60">
                Sonic Range
              </p>
              <h2
                id="home-genres-heading"
                className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6]"
              >
                Genres
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FFF8F6]/75">
                Vocal and songwriting work spanning six core styles across the
                BandLab catalog.
              </p>
            </div>

            <div className="gsap-stagger-group grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:col-span-8">
              {ARTIST_PROFILE.genres.map((genre, idx) => (
                <div
                  key={genre}
                  className="gsap-stagger-item flex items-baseline justify-between border-b border-[#FFF8F6]/15 py-4"
                >
                  <span className="font-display text-2xl font-medium text-[#FFF8F6]">
                    {genre}
                  </span>
                  <span className="font-mono-meta text-xs text-[#FFF8F6]/50">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Verified Stats Strip */}
      <section
        aria-labelledby="home-stats-heading"
        className="border-t border-[#FFF8F6]/15 bg-[#400F07]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal flex flex-wrap items-baseline justify-between gap-4 pb-8">
            <h2
              id="home-stats-heading"
              className="font-display text-3xl font-semibold text-[#FFF8F6] sm:text-4xl"
            >
              BandLab Standing
            </h2>
            <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
              BandLab since {ARTIST_PROFILE.joinedDate}
            </p>
          </div>

          <dl className="gsap-stagger-group grid grid-cols-2 gap-6 border-t border-[#FFF8F6]/15 pt-8 lg:grid-cols-4">
            <div className="gsap-stagger-item border-b border-[#FFF8F6]/12 pb-5 lg:border-b-0 lg:border-r lg:pr-6">
              <dt className="text-xs text-[#FFF8F6]/65">Followers</dt>
              <dd className="mt-2 font-mono-meta text-3xl font-semibold text-[#FFF8F6] sm:text-4xl">
                {ARTIST_PROFILE.stats.followers.toLocaleString()}
              </dd>
            </div>

            <div className="gsap-stagger-item border-b border-[#FFF8F6]/12 pb-5 lg:border-b-0 lg:border-r lg:pr-6">
              <dt className="text-xs text-[#FFF8F6]/65">Following</dt>
              <dd className="mt-2 font-mono-meta text-3xl font-semibold text-[#FFF8F6] sm:text-4xl">
                {ARTIST_PROFILE.stats.following.toLocaleString()}
              </dd>
            </div>

            <div className="gsap-stagger-item border-b border-[#FFF8F6]/12 pb-5 lg:border-b-0 lg:border-r lg:pr-6">
              <dt className="text-xs text-[#FFF8F6]/65">Total Plays</dt>
              <dd className="mt-2 font-mono-meta text-3xl font-semibold text-[#FFF8F6] sm:text-4xl">
                {ARTIST_PROFILE.stats.totalPlays.toLocaleString()}
              </dd>
            </div>

            <div className="gsap-stagger-item pb-5 lg:pb-0">
              <dt className="text-xs text-[#FFF8F6]/65">Total Tracks</dt>
              <dd className="mt-2 font-mono-meta text-3xl font-semibold text-[#FFF8F6] sm:text-4xl">
                {ARTIST_PROFILE.stats.totalTracks.toLocaleString()}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Section 6: Official Platforms & BandLab DM */}
      <section
        aria-labelledby="home-platforms-heading"
        className="border-t border-[#FFF8F6]/15 bg-[#4A1209]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                Official Platforms
              </p>
              <h2
                id="home-platforms-heading"
                className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6] sm:text-5xl"
              >
                BandLab & Instagram
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#FFF8F6]/80">
                Stream the complete catalog on BandLab ({ARTIST_PROFILE.bandlabHandle}) or follow updates on Instagram ({ARTIST_PROFILE.instagramHandle}). Direct feature inquiries go through BandLab DM.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={ARTIST_PROFILE.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#FFF8F6] px-5 py-3 text-sm font-medium text-[#400F07] transition-colors hover:bg-[#FFF8F6]/90 whitespace-nowrap"
              >
                <span>BandLab</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={ARTIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#FFF8F6]/35 px-5 py-3 text-sm font-medium text-[#FFF8F6] transition-colors hover:bg-[#FFF8F6]/10 whitespace-nowrap"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/connect"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#FFF8F6]/20 px-5 py-3 text-sm font-medium text-[#FFF8F6]/90 transition-colors hover:border-[#FFF8F6]/45 whitespace-nowrap"
              >
                <span>Connect</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

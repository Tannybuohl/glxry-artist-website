import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ARTIST_PROFILE, VELVET_NOEL } from '../data/artist';
import { useGsapReveal } from '../hooks/useGsapReveal';

const COLLABORATOR_DETAILS = [
  { name: 'JC Noir', track: 'Mahogany (feat. JC Noir)' },
  { name: 'Ambi', track: 'Cold Sweats (feat. Ambi)' },
  { name: 'MIILA', track: "What's inside of me (feat. MIILA)" },
  { name: 'Charliebenz', track: 'Love you (feat. Charliebenz)' },
];

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [photoFailed, setPhotoFailed] = useState(false);

  useGsapReveal(pageRef, []);

  return (
    <div ref={pageRef}>
      {/* Section 1: Editorial Portrait Hero */}
      <section className="border-b border-[#FFF8F6]/15 bg-[#2B0904]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="gsap-hero font-mono-meta text-xs text-[#FFF8F6]/65">
                {ARTIST_PROFILE.role} · {ARTIST_PROFILE.location}
              </p>
              <h1 className="gsap-hero mt-3 font-display text-5xl font-semibold text-[#FFF8F6] sm:text-6xl lg:text-7xl">
                About {ARTIST_PROFILE.name}
              </h1>
              <p className="gsap-hero mt-5 max-w-xl text-base leading-relaxed text-[#FFF8F6]/85">
                Vocalist and songwriter based in Dallas, Texas, active on BandLab as{' '}
                <a
                  href={ARTIST_PROFILE.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#FFF8F6]/45 underline-offset-4 hover:decoration-[#FFF8F6]"
                >
                  {ARTIST_PROFILE.bandlabHandle}
                </a>{' '}
                since {ARTIST_PROFILE.joinedDate}.
              </p>
            </div>

            <div className="gsap-hero lg:col-span-5">
              <div className="aspect-square max-w-sm overflow-hidden border border-[#FFF8F6]/20 bg-[#400F07] lg:ml-auto">
                {!photoFailed ? (
                  <img
                    src={ARTIST_PROFILE.profilePhoto}
                    alt="GLXRY portrait photograph"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-3xl text-[#FFF8F6]/60">
                    {ARTIST_PROFILE.name}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Exact Quoted Bio Pull-Quote */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="gsap-reveal mx-auto max-w-3xl border-y border-[#FFF8F6]/20 py-10 text-center">
          <p className="font-mono-meta text-xs text-[#FFF8F6]/60">
            BandLab Profile Bio
          </p>
          <blockquote className="mt-4 font-display text-3xl italic leading-snug text-[#FFF8F6] sm:text-4xl">
            {ARTIST_PROFILE.bioQuote}
          </blockquote>
        </div>
      </section>

      {/* Section 3: Verified Profile Details & Velvet Noel Note */}
      <section className="border-t border-[#FFF8F6]/15 bg-[#2B0904]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                Artist Record
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6]">
                Verified Facts
              </h2>
            </div>

            <dl className="divide-y divide-[#FFF8F6]/15 border-y border-[#FFF8F6]/15 lg:col-span-7">
              <div className="flex flex-wrap justify-between gap-2 py-4">
                <dt className="text-sm text-[#FFF8F6]/65">Artist Name</dt>
                <dd className="font-medium text-[#FFF8F6]">{ARTIST_PROFILE.name}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-4">
                <dt className="text-sm text-[#FFF8F6]/65">Discipline</dt>
                <dd className="font-medium text-[#FFF8F6]">{ARTIST_PROFILE.role}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-4">
                <dt className="text-sm text-[#FFF8F6]/65">Origin</dt>
                <dd className="font-medium text-[#FFF8F6]">{ARTIST_PROFILE.location}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-4">
                <dt className="text-sm text-[#FFF8F6]/65">BandLab Handle</dt>
                <dd className="font-mono-meta text-sm text-[#FFF8F6]">
                  {ARTIST_PROFILE.bandlabHandle}
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-4">
                <dt className="text-sm text-[#FFF8F6]/65">BandLab Member Since</dt>
                <dd className="font-mono-meta text-sm text-[#FFF8F6]">
                  {ARTIST_PROFILE.joinedDate}
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-4">
                <dt className="text-sm text-[#FFF8F6]/65">Latest Deluxe Release</dt>
                <dd className="text-right text-sm text-[#FFF8F6]">
                  {VELVET_NOEL.title} ·{' '}
                  <span className="font-mono-meta">{VELVET_NOEL.releaseDate}</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Section 4: Genres */}
      <section className="border-t border-[#FFF8F6]/15 bg-[#400F07]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal border-b border-[#FFF8F6]/15 pb-5">
            <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
              Catalogue Styles
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6]">
              Genres
            </h2>
          </div>

          <div className="gsap-stagger-group mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ARTIST_PROFILE.genres.map((genre, idx) => (
              <div
                key={genre}
                className="gsap-stagger-item border border-[#FFF8F6]/15 bg-[#4A1209] p-5"
              >
                <span className="font-mono-meta text-xs text-[#FFF8F6]/50">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 font-display text-2xl font-medium text-[#FFF8F6]">
                  {genre}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Collaborators */}
      <section className="border-t border-[#FFF8F6]/15 bg-[#2B0904]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal border-b border-[#FFF8F6]/15 pb-5">
            <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
              Verified Features
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6]">
              Collaborators
            </h2>
          </div>

          <div className="gsap-stagger-group mt-8 grid gap-4 sm:grid-cols-2">
            {COLLABORATOR_DETAILS.map((collab) => (
              <div
                key={collab.name}
                className="gsap-stagger-item border border-[#FFF8F6]/15 bg-[#400F07] p-5"
              >
                <h3 className="font-display text-2xl font-medium text-[#FFF8F6]">
                  {collab.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#FFF8F6]/70">
                  Featured on {collab.track}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: BandLab Stats & Next Step */}
      <section className="border-t border-[#FFF8F6]/15 bg-[#4A1209]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal grid gap-10 lg:grid-cols-12 lg:items-center">
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-8">
              <div>
                <dt className="text-xs text-[#FFF8F6]/65">Followers</dt>
                <dd className="mt-1 font-mono-meta text-3xl font-semibold text-[#FFF8F6]">
                  {ARTIST_PROFILE.stats.followers}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#FFF8F6]/65">Following</dt>
                <dd className="mt-1 font-mono-meta text-3xl font-semibold text-[#FFF8F6]">
                  {ARTIST_PROFILE.stats.following}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#FFF8F6]/65">Total Plays</dt>
                <dd className="mt-1 font-mono-meta text-3xl font-semibold text-[#FFF8F6]">
                  {ARTIST_PROFILE.stats.totalPlays.toLocaleString()}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#FFF8F6]/65">Tracks</dt>
                <dd className="mt-1 font-mono-meta text-3xl font-semibold text-[#FFF8F6]">
                  {ARTIST_PROFILE.stats.totalTracks}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                to="/music"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#FFF8F6] px-5 py-2.5 text-sm font-medium text-[#400F07] whitespace-nowrap"
              >
                <span>Explore Music</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={ARTIST_PROFILE.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#FFF8F6]/35 px-5 py-2.5 text-sm font-medium text-[#FFF8F6] whitespace-nowrap"
              >
                <span>BandLab</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

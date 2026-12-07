import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/artist';
import { useGsapReveal } from '../hooks/useGsapReveal';

export function ConnectPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState(false);

  useGsapReveal(pageRef, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedNote(true);
  };

  return (
    <div ref={pageRef}>
      {/* Section 1: Editorial Connect Header */}
      <section className="border-b border-[#FFF8F6]/15 bg-[#2B0904]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="gsap-hero font-mono-meta text-xs text-[#FFF8F6]/65">
            {ARTIST_PROFILE.location} · Features & Inquiries
          </p>
          <h1 className="gsap-hero mt-3 font-display text-5xl font-semibold text-[#FFF8F6] sm:text-6xl">
            Connect
          </h1>
          <p className="gsap-hero mt-4 max-w-2xl text-base leading-relaxed text-[#FFF8F6]/80">
            As stated in GLXRY&apos;s official BandLab bio ({ARTIST_PROFILE.bioQuote}), direct contact and feature requests go through BandLab DM.
          </p>
        </div>
      </section>

      {/* Section 2 & 3: Official BandLab DM CTA & Instagram */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="gsap-stagger-group grid gap-6 md:grid-cols-2">
          <article className="gsap-stagger-item flex flex-col justify-between border border-[#FFF8F6]/25 bg-[#4A1209] p-6 sm:p-8">
            <div>
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                Primary Contact Route
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#FFF8F6] sm:text-4xl">
                BandLab DM
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FFF8F6]/80">
                Message {ARTIST_PROFILE.bandlabHandle} directly on BandLab for feature verses, vocal collaborations, and catalog inquiries.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={ARTIST_PROFILE.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#FFF8F6] px-6 py-3 text-sm font-medium text-[#400F07] transition-colors hover:bg-[#FFF8F6]/90 whitespace-nowrap"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>DM {ARTIST_PROFILE.bandlabHandle} on BandLab</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="gsap-stagger-item flex flex-col justify-between border border-[#FFF8F6]/20 bg-[#2B0904] p-6 sm:p-8">
            <div>
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                Official Social
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#FFF8F6] sm:text-4xl">
                Instagram
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FFF8F6]/80">
                Follow {ARTIST_PROFILE.instagramHandle} on Instagram for artist updates from Dallas, TX.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={ARTIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#FFF8F6]/35 px-6 py-3 text-sm font-medium text-[#FFF8F6] transition-colors hover:bg-[#FFF8F6]/10 whitespace-nowrap"
              >
                <span>Open Instagram ({ARTIST_PROFILE.instagramHandle})</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Section 4: Unwired Booking Form (Explicitly Labelled Not Yet Connected) */}
      <section
        aria-labelledby="connect-booking-heading"
        className="border-t border-[#FFF8F6]/15 bg-[#2B0904]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-meta text-xs text-[#FFF8F6]/70">
                Status: Not yet connected — contact via BandLab DM
              </p>
              <h2
                id="connect-booking-heading"
                className="mt-2 font-display text-4xl font-semibold text-[#FFF8F6]"
              >
                Booking Form
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FFF8F6]/80">
                This booking form is not yet connected to a backend inbox and no booking email address exists. Please reach out directly via BandLab DM at{' '}
                <a
                  href={ARTIST_PROFILE.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#FFF8F6]/45 underline-offset-4 hover:decoration-[#FFF8F6]"
                >
                  {ARTIST_PROFILE.bandlabHandle}
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="border border-[#FFF8F6]/20 bg-[#400F07] p-6 sm:p-8"
              >
                <div className="mb-6 border-b border-[#FFF8F6]/15 pb-3">
                  <p className="font-mono-meta text-xs text-[#FFF8F6]/75">
                    Not yet connected — contact via BandLab DM
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-[#FFF8F6]"
                    >
                      Name
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or artist handle"
                      className="mt-2 w-full min-h-[44px] border border-[#FFF8F6]/25 bg-[#2B0904] px-3.5 py-2.5 text-sm text-[#FFF8F6] placeholder:text-[#FFF8F6]/40"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-medium text-[#FFF8F6]"
                    >
                      Message
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your feature or inquiry details"
                      className="mt-2 w-full border border-[#FFF8F6]/25 bg-[#2B0904] px-3.5 py-2.5 text-sm text-[#FFF8F6] placeholder:text-[#FFF8F6]/40"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="min-h-[44px] border border-[#FFF8F6]/40 bg-[#4A1209] px-5 py-2.5 text-sm font-medium text-[#FFF8F6] transition-colors hover:bg-[#FFF8F6] hover:text-[#400F07]"
                    >
                      Preview Inquiry (Unwired)
                    </button>

                    <span className="font-mono-meta text-xs text-[#FFF8F6]/60">
                      Not yet connected — contact via BandLab DM
                    </span>
                  </div>
                </div>

                {submittedNote && (
                  <div
                    role="status"
                    className="mt-6 border border-[#FFF8F6]/25 bg-[#2B0904] p-4 text-sm text-[#FFF8F6]"
                  >
                    <p className="font-medium">
                      This booking form is not yet connected — no message was sent.
                    </p>
                    <p className="mt-1 text-[#FFF8F6]/80">
                      Please contact GLXRY directly via BandLab DM at{' '}
                      <a
                        href={ARTIST_PROFILE.bandlabUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4"
                      >
                        {ARTIST_PROFILE.bandlabHandle}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Collaboration & Genre Notes */}
      <section className="border-t border-[#FFF8F6]/15 bg-[#400F07]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="gsap-reveal grid gap-10 lg:grid-cols-2">
            <div>
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                Confirmed Collaborators
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#FFF8F6]">
                Past Features
              </h2>
              <ul className="mt-5 divide-y divide-[#FFF8F6]/15 border-y border-[#FFF8F6]/15">
                {ARTIST_PROFILE.collaborators.map((collab) => (
                  <li key={collab} className="py-3 font-display text-2xl text-[#FFF8F6]">
                    {collab}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                Active Sounds
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#FFF8F6]">
                Genres
              </h2>
              <ul className="mt-5 divide-y divide-[#FFF8F6]/15 border-y border-[#FFF8F6]/15">
                {ARTIST_PROFILE.genres.map((genre) => (
                  <li key={genre} className="py-3 font-display text-2xl text-[#FFF8F6]">
                    {genre}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Verified Platform Scope */}
      <section className="border-t border-[#FFF8F6]/15 bg-[#4A1209]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="gsap-reveal flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="font-mono-meta text-xs text-[#FFF8F6]/65">
                Verified Channels Only
              </p>
              <p className="mt-2 text-sm text-[#FFF8F6]/85">
                GLXRY is officially active only on BandLab ({ARTIST_PROFILE.bandlabHandle}) and Instagram ({ARTIST_PROFILE.instagramHandle}).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={ARTIST_PROFILE.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#FFF8F6]/35 px-4 py-2 text-xs font-medium text-[#FFF8F6] whitespace-nowrap"
              >
                <span>BandLab</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={ARTIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#FFF8F6]/35 px-4 py-2 text-xs font-medium text-[#FFF8F6] whitespace-nowrap"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import {
  BRAND_EXPERIENCE,
  CREATOR_PROFILE,
  type VideoProject,
} from '../data/portfolio';

interface HeroSectionProps {
  featuredProject: VideoProject;
  onPlayProject: (project: VideoProject) => void;
}

export function HeroSection({
  featuredProject,
  onPlayProject,
}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section id="top" className="relative border-b border-white/8">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-14 lg:px-8 lg:pt-12 lg:pb-16">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Quiet unboxed kicker + cropped avatar */}
              <div className="mb-6 flex items-center gap-4">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#18181D]">
                  {!avatarFailed ? (
                    <img
                      src={CREATOR_PROFILE.avatarCrop}
                      alt="Ahmod Folorunsho portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-sm font-semibold text-[#E5A93B]">
                      AF
                    </div>
                  )}
                </div>
                <p className="text-sm text-[#A6A39E]">
                  <span className="font-medium text-[#F5F3EF]">
                    {CREATOR_PROFILE.fullName}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-[#787570]">
                    ·
                  </span>
                  <span>AI Video Creator</span>
                  <span aria-hidden="true" className="mx-2 text-[#787570]">
                    ·
                  </span>
                  <span>Drama Ads &amp; Motion</span>
                </p>
              </div>

              <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.65rem)] font-bold leading-[1.06] tracking-tight text-[#F5F3EF]">
                {CREATOR_PROFILE.heroHeadline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A6A39E] sm:text-lg">
                {CREATOR_PROFILE.heroSubheadline}
              </p>

              {/* Single Dominant Primary Action + Quiet Secondary Action */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onPlayProject(featuredProject)}
                  className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-[#E5A93B] px-6 text-sm font-semibold text-[#08080A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F0BC58] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F3EF]"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  Watch Featured Reel
                </button>
                <a
                  href="#work"
                  className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/12 px-6 text-sm font-medium text-[#F5F3EF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/25 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B]"
                >
                  Explore All 5 Samples
                  <ArrowDownRight className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Editorial Disciplines Line */}
            <div className="mt-10 border-t border-white/8 pt-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-xs text-[#787570] tabular-nums">01</p>
                  <p className="mt-1 text-sm font-medium text-[#F5F3EF]">
                    AI Drama Ads
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6A39E]">
                    Story-driven hooks built to convert
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#787570] tabular-nums">02</p>
                  <p className="mt-1 text-sm font-medium text-[#F5F3EF]">
                    AI Motion Graphics
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6A39E]">
                    Kinetic captions &amp; visual pacing
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#787570] tabular-nums">03</p>
                  <p className="mt-1 text-sm font-medium text-[#F5F3EF]">
                    Rapid Script Adaptation
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6A39E]">
                    Fast pivots shaped by audience insight
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Featured 9:16 Cinema Frame */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => onPlayProject(featuredProject)}
              aria-label={`Play featured reel: ${featuredProject.title}`}
              className="group relative w-full max-w-[330px] overflow-hidden rounded-2xl border border-white/10 bg-[#111114] text-left aspect-[9/15] lg:h-full lg:max-h-[490px] lg:aspect-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B]"
            >
              {!heroImgFailed ? (
                <img
                  src={featuredProject.thumbnail}
                  alt={featuredProject.title}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1E1B16] to-[#0E0E11] p-6 text-center">
                  <Play className="h-10 w-10 text-[#E5A93B]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-[#F5F3EF]">
                    {featuredProject.title}
                  </p>
                </div>
              )}

              {/* Measured Scrim for 4.5:1 Contrast */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15" />

              {/* Center Cinema Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/55 text-[#F5F3EF] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:border-[#E5A93B] group-hover:bg-[#E5A93B] group-hover:text-[#08080A]">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-xs text-[#E5A93B] tabular-nums">
                  {featuredProject.category} · {featuredProject.aspectRatio}
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#F5F3EF]">
                  {featuredProject.title}
                </p>
                <p className="mt-1 text-xs text-[#D5D2CC]">
                  Click to play full video in screening room
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Full-Width Brand Roster Strip Below Split */}
        <div className="mt-10 border-t border-white/8 pt-6">
          <p className="text-xs font-medium text-[#787570]">
            Brands &amp; Campaign Experience
          </p>
          <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_EXPERIENCE.map((brand) => (
              <div
                key={brand.name}
                className="flex flex-col justify-between rounded-xl border border-white/8 bg-[#111114] px-5 py-4"
              >
                <div>
                  <span
                    className={`block font-mono text-[11px] whitespace-nowrap ${
                      brand.status === 'Current Partner'
                        ? 'text-[#E5A93B]'
                        : 'text-[#787570]'
                    }`}
                  >
                    {brand.status}
                  </span>
                  <span className="mt-1 block font-display text-base font-semibold text-[#F5F3EF] whitespace-nowrap">
                    {brand.name}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#A6A39E]">{brand.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

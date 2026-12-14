import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CREATOR_PROFILE } from '../data/portfolio';

export function AboutSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="about" className="border-b border-white/8 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Cropped Square Headshot */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] aspect-square lg:h-full lg:aspect-auto">
              {!portraitFailed ? (
                <img
                  src={CREATOR_PROFILE.avatarCrop}
                  alt="Ahmod Folorunsho in his video studio"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[320px] w-full items-center justify-center bg-[#18181D] font-display text-4xl font-bold text-[#E5A93B]">
                  AF
                </div>
              )}
            </div>
          </div>

          {/* Right: Editorial Biography */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#E5A93B]">
                About the Creator
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F3EF] sm:text-4xl">
                Marketing instincts first. AI craft second.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A6A39E]">
                {CREATOR_PROFILE.bioParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/8 pt-6">
              <p className="text-xs font-medium text-[#787570]">
                Core Strengths
              </p>
              <p className="mt-2 text-sm text-[#D5D2CC]">
                AI Video Creation · AI Drama Ads · AI Motion Graphics · Audience Psychology · Fast Script Adaptation
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <a
                  href={CREATOR_PROFILE.contacts.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:text-[#E5A93B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] rounded-sm"
                >
                  X ({CREATOR_PROFILE.contacts.xHandle})
                  <ArrowUpRight className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                </a>
                <a
                  href={CREATOR_PROFILE.contacts.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:text-[#E5A93B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] rounded-sm"
                >
                  Facebook Profile
                  <ArrowUpRight className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

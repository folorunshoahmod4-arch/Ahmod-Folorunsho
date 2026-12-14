import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  CREATOR_PROFILE,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type VideoProject,
} from '../data/portfolio';
import { filterProjects, getCategoryCounts } from '../utils/portfolioLogic';

interface WorkGalleryProps {
  projects: VideoProject[];
  onSelectProject: (project: VideoProject) => void;
}

function ReelCard({
  project,
  index,
  onSelect,
}: {
  project: VideoProject;
  index: number;
  onSelect: (project: VideoProject) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Watch ${project.title} (${project.client})`}
        className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111114] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B]"
      >
        {!imgFailed ? (
          <img
            src={project.thumbnail}
            alt={`Still frame from ${project.title}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1D1B17] to-[#0D0D10] p-6 text-center">
            <Play className="h-9 w-9 text-[#E5A93B]" aria-hidden="true" />
            <p className="mt-3 font-display text-base font-semibold text-[#F5F3EF]">
              {project.title}
            </p>
          </div>
        )}

        {/* Measured Contrast Scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/30 to-black/10" />

        {/* Subtle Index Number Top Left */}
        <div className="pointer-events-none absolute top-4 left-4">
          <span className="font-mono text-xs text-white/80 tabular-nums drop-shadow-sm">
            {String(index + 1).padStart(2, '0')} · {project.aspectRatio}
          </span>
        </div>

        {/* Center Play Trigger */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-black/50 text-[#F5F3EF] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:border-[#E5A93B] group-hover:bg-[#E5A93B] group-hover:text-[#08080A]">
            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
          </span>
        </div>

        {/* Bottom Unboxed Metadata & Title */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-xs text-[#D5D2CC]">
            <span className="text-[#E5A93B]">{project.category}</span>
            <span aria-hidden="true" className="mx-1.5 text-white/40">
              ·
            </span>
            <span>{project.client}</span>
          </p>
          <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#F5F3EF]">
            {project.title}
          </h3>
        </div>
      </button>

      {/* Clean Editorial Summary Below Poster */}
      <p className="mt-3.5 text-sm leading-relaxed text-[#A6A39E]">
        {project.summary}
      </p>
    </article>
  );
}

export function WorkGallery({ projects, onSelectProject }: WorkGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const counts = getCategoryCounts(projects);
  const visibleProjects = filterProjects(projects, activeCategory);

  return (
    <section id="work" className="border-b border-white/8 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E5A93B]">
              Selected Reels · Vertical 9:16 Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F3EF] sm:text-4xl">
              Real samples built for attention and action
            </h2>
            <p className="mt-3 text-base text-[#A6A39E]">
              Every video below is formatted in native 9:16 for Reels, TikTok, Shorts, and paid social feeds. Click any poster to watch the full cut with director notes.
            </p>
          </div>

          <a
            href={CREATOR_PROFILE.driveFolderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-[#F5F3EF] whitespace-nowrap shrink-0 transition-colors hover:text-[#E5A93B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] rounded-sm"
          >
            Open full Drive folder
            <ArrowUpRight className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter video samples by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/8 pb-6"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = counts[category];
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] ${
                  isActive
                    ? 'bg-[#E5A93B] text-[#08080A] font-semibold'
                    : 'bg-[#111114] text-[#A6A39E] border border-white/8 hover:text-[#F5F3EF] hover:border-white/20'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#08080A]/80' : 'text-[#787570]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 9:16 Vertical Cinema Grid */}
        <div
          data-testid="reel-grid"
          className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project, idx) => (
            <ReelCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}

          {activeCategory === 'All' && (
            <div className="flex flex-col">
              <div className="flex aspect-[9/16] w-full flex-col justify-between rounded-2xl border border-[#E5A93B]/25 bg-[#111114] p-7">
                <div>
                  <p className="font-mono text-xs text-[#E5A93B] tabular-nums">
                    06 · YOUR BRAND NEXT
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[#F5F3EF]">
                    Want a custom AI drama ad or branded reel for your audience?
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#A6A39E]">
                    Send your product details or rough script. I adapt angles fast and deliver vertical cuts ready for paid social and organic feeds.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={CREATOR_PROFILE.avatarCrop}
                      alt="Ahmod Folorunsho"
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full border border-white/15 object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#F5F3EF]">
                        {CREATOR_PROFILE.fullName}
                      </p>
                      <p className="text-xs text-[#787570]">
                        Currently partnering with Rango Hub
                      </p>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#E5A93B] px-5 text-sm font-semibold text-[#08080A] transition-colors hover:bg-[#F0BC58] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F3EF]"
                  >
                    Start Your Project Brief
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-[#A6A39E]">
                Available for single drama ads, branded spokesperson reels, and monthly creative retainers.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

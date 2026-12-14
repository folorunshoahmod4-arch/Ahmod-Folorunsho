import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Loader2,
  MessageSquare,
  X,
} from 'lucide-react';
import type { VideoProject } from '../data/portfolio';
import {
  buildDrivePreviewUrl,
  buildDriveViewUrl,
} from '../utils/portfolioLogic';

interface VideoLightboxProps {
  project: VideoProject | null;
  totalProjects: number;
  currentIndex: number;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onRequestSimilar: (project: VideoProject) => void;
}

export function VideoLightbox({
  project,
  totalProjects,
  currentIndex,
  onClose,
  onNavigate,
  onRequestSimilar,
}: VideoLightboxProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    setIframeLoaded(false);
  }, [project?.driveFileId]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const embedUrl = buildDrivePreviewUrl(project.driveFileId);
  const directUrl = buildDriveViewUrl(project.driveFileId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0E0E12] lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar Inside Modal (Close Button) */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video player"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-[#F5F3EF] transition-colors hover:border-[#E5A93B] hover:text-[#E5A93B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: True 9:16 Vertical Video Theater */}
        <div className="flex items-center justify-center bg-[#050507] p-4 sm:p-6 lg:w-[46%]">
          <div className="relative aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-xl border border-white/10 bg-[#0B0B0E] sm:max-w-[350px]">
            {/* Poster & Loading Layer underneath iframe */}
            {!iframeLoaded && (
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center">
                <img
                  src={project.thumbnail}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-top opacity-35 blur-[2px]"
                />
                <div className="relative z-10 flex flex-col items-center gap-2.5 px-6 text-center">
                  <Loader2
                    className="h-7 w-7 animate-spin text-[#E5A93B]"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-medium text-[#F5F3EF]">
                    Loading video preview…
                  </p>
                </div>
              </div>
            )}

            <iframe
              key={project.driveFileId}
              src={embedUrl}
              title={`Video player for ${project.title}`}
              allow="autoplay; fullscreen"
              onLoad={() => setIframeLoaded(true)}
              className="relative z-10 h-full w-full border-0"
            />
          </div>
        </div>

        {/* Right: Director Breakdown & Actions */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 sm:p-8">
          <div className="pr-8">
            <p className="font-mono text-xs text-[#E5A93B] tabular-nums">
              Reel {String(currentIndex + 1).padStart(2, '0')} of{' '}
              {String(totalProjects).padStart(2, '0')} · {project.category} ·{' '}
              {project.aspectRatio}
            </p>

            <h3
              id="lightbox-title"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F5F3EF] sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="mt-2 text-sm text-[#A6A39E]">
              <span>Client: {project.client}</span>
              <span aria-hidden="true" className="mx-2 text-[#787570]">
                ·
              </span>
              <span className="font-mono text-xs tabular-nums">
                {project.fileSizeLabel}
              </span>
            </p>

            <p className="mt-6 text-sm leading-relaxed text-[#D5D2CC] sm:text-base">
              {project.summary}
            </p>

            <div className="mt-6 border-t border-white/8 pt-6">
              <p className="text-xs font-semibold text-[#F5F3EF]">
                Marketing Angle
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#A6A39E]">
                {project.marketingAngle}
              </p>
            </div>

            <div className="mt-6 border-t border-white/8 pt-6">
              <p className="text-xs font-semibold text-[#F5F3EF]">
                Production Deliverables
              </p>
              <p className="mt-2 text-sm text-[#A6A39E]">
                {project.deliverables.join(' · ')}
              </p>
            </div>
          </div>

          {/* Actions & Prev/Next Controls */}
          <div className="mt-8 border-t border-white/8 pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRequestSimilar(project)}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#E5A93B] px-5 text-sm font-semibold text-[#08080A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F0BC58] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F3EF]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Request a Similar Video
              </button>

              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/12 px-4 text-sm font-medium text-[#F5F3EF] whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B]"
              >
                Open in Drive
                <ExternalLink className="h-4 w-4 text-[#A6A39E]" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                className="inline-flex h-10 items-center gap-2 text-sm font-medium text-[#A6A39E] transition-colors hover:text-[#F5F3EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] rounded-sm"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Previous Reel
              </button>

              <button
                type="button"
                onClick={() => onNavigate('next')}
                className="inline-flex h-10 items-center gap-2 text-sm font-medium text-[#A6A39E] transition-colors hover:text-[#F5F3EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] rounded-sm"
              >
                Next Reel
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

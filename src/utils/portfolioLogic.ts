import type { ProjectCategory, VideoProject } from '../data/portfolio';

export interface BriefFormValues {
  name: string;
  brand: string;
  videoType: string;
  details: string;
}

export interface BriefValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof BriefFormValues, string>>;
}

export function filterProjects(
  projects: VideoProject[],
  category: ProjectCategory
): VideoProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getCategoryCounts(
  projects: VideoProject[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    All: projects.length,
    'AI Drama Ads': 0,
    'Brand Campaigns': 0,
    'Motion & Direct Response': 0,
    'AI Podcast': 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

export function getAdjacentProject(
  projects: VideoProject[],
  currentId: string,
  direction: 'next' | 'prev'
): VideoProject | null {
  if (projects.length === 0) {
    return null;
  }
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) {
    return projects[0];
  }
  const offset = direction === 'next' ? 1 : -1;
  const nextIndex = (index + offset + projects.length) % projects.length;
  return projects[nextIndex];
}

export function buildDrivePreviewUrl(driveFileId: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(driveFileId)}/preview`;
}

export function buildDriveViewUrl(driveFileId: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(driveFileId)}/view`;
}

export function validateBrief(values: BriefFormValues): BriefValidationResult {
  const errors: Partial<Record<keyof BriefFormValues, string>> = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.brand.trim()) {
    errors.brand = 'Please enter your brand or project name.';
  }

  if (!values.videoType.trim()) {
    errors.videoType = 'Please select a video style.';
  }

  if (values.details.trim().length < 10) {
    errors.details = 'Share a few words about your script, goal, or deadline (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatBriefMessage(values: BriefFormValues): string {
  return [
    `Hi Ahmod, I'd like to book an AI video production.`,
    `Name: ${values.name.trim()}`,
    `Brand / Project: ${values.brand.trim()}`,
    `Video Type: ${values.videoType.trim()}`,
    `Brief: ${values.details.trim()}`,
  ].join('\n');
}

export function buildWhatsAppInquiryUrl(
  phoneDigits: string,
  values: BriefFormValues
): string {
  const message = formatBriefMessage(values);
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoInquiryUrl(
  email: string,
  values: BriefFormValues
): string {
  const subject = `AI Video Inquiry — ${values.brand.trim()} (${values.videoType.trim()})`;
  const body = formatBriefMessage(values);
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

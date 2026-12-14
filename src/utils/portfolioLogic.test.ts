import test from 'node:test';
import assert from 'node:assert/strict';
import { VIDEO_PROJECTS } from '../data/portfolio';
import {
  buildDrivePreviewUrl,
  buildDriveViewUrl,
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
  filterProjects,
  getAdjacentProject,
  getCategoryCounts,
  validateBrief,
} from './portfolioLogic';

test('filterProjects returns all projects for All and filters accurately by category', () => {
  const all = filterProjects(VIDEO_PROJECTS, 'All');
  assert.equal(all.length, 5);

  const brandCampaigns = filterProjects(VIDEO_PROJECTS, 'Brand Campaigns');
  assert.equal(brandCampaigns.length, 2);
  assert.ok(brandCampaigns.every((p) => p.category === 'Brand Campaigns'));

  const dramaAds = filterProjects(VIDEO_PROJECTS, 'AI Drama Ads');
  assert.equal(dramaAds.length, 1);
  assert.equal(dramaAds[0].id, 'ninja-blender-drama');
});

test('getCategoryCounts totals match total project count', () => {
  const counts = getCategoryCounts(VIDEO_PROJECTS);
  assert.equal(counts.All, 5);
  assert.equal(
    counts['AI Drama Ads'] +
      counts['Brand Campaigns'] +
      counts['Motion & Direct Response'] +
      counts['AI Podcast'],
    5
  );
});

test('getAdjacentProject wraps cleanly in both directions', () => {
  const first = VIDEO_PROJECTS[0];
  const last = VIDEO_PROJECTS[VIDEO_PROJECTS.length - 1];

  assert.equal(getAdjacentProject(VIDEO_PROJECTS, first.id, 'prev')?.id, last.id);
  assert.equal(getAdjacentProject(VIDEO_PROJECTS, last.id, 'next')?.id, first.id);
  assert.equal(
    getAdjacentProject(VIDEO_PROJECTS, first.id, 'next')?.id,
    VIDEO_PROJECTS[1].id
  );
});

test('buildDrivePreviewUrl and buildDriveViewUrl generate valid Google Drive links', () => {
  const id = '1xtSMu3KkYEKbN6j3pEzCg8eSouojMJd3';
  assert.equal(
    buildDrivePreviewUrl(id),
    'https://drive.google.com/file/d/1xtSMu3KkYEKbN6j3pEzCg8eSouojMJd3/preview'
  );
  assert.equal(
    buildDriveViewUrl(id),
    'https://drive.google.com/file/d/1xtSMu3KkYEKbN6j3pEzCg8eSouojMJd3/view'
  );
});

test('validateBrief rejects empty inputs and accepts complete project briefs', () => {
  const invalid = validateBrief({
    name: '',
    brand: ' ',
    videoType: 'AI Drama Ads',
    details: 'short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.brand);
  assert.ok(invalid.errors.details);

  const valid = validateBrief({
    name: 'Tunde',
    brand: 'Rango Hub',
    videoType: 'AI Drama Ads',
    details: 'Looking for three 30-second vertical drama ads for our Q3 launch.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('inquiry URL builders include encoded brief parameters', () => {
  const brief = {
    name: 'Tunde',
    brand: 'Rango Hub',
    videoType: 'AI Drama Ads',
    details: 'Need 3 vertical reels next week.',
  };
  const waUrl = buildWhatsAppInquiryUrl('2349037572657', brief);
  assert.ok(waUrl.startsWith('https://wa.me/2349037572657?text='));
  assert.ok(waUrl.includes(encodeURIComponent('Rango Hub')));

  const mailUrl = buildMailtoInquiryUrl('ahmodfolorunsho77@gmail.com', brief);
  assert.ok(mailUrl.startsWith('mailto:ahmodfolorunsho77@gmail.com?subject='));
  assert.ok(mailUrl.includes(encodeURIComponent('AI Drama Ads')));
});

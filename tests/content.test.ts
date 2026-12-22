import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluate, parse } from 'groq-js';
import { localize } from '../src/i18n/localize.ts';
import { getSiteContent } from '../src/lib/sanity/content.ts';
import { siteContentQuery } from '../src/lib/sanity/queries.ts';
import { validateSiteContent } from '../src/lib/sanity/validate.ts';
import type { Project, ProjectImage } from '../src/lib/sanity/types.ts';
import { validContent } from './fixtures/content.ts';

/** Stored shape of projects, deliberately out of order, plus drafts that must stay hidden. */
function projectDocuments(projects: Project[]): Record<string, unknown>[] {
  const documents: Record<string, unknown>[] = [];
  const stored = (image: ProjectImage, id: string) => {
    documents.push({ _id: id, _type: 'sanity.imageAsset', url: image.url, metadata: { dimensions: { width: image.width, height: image.height } } });
    return { _type: 'projectImage', alt: image.alt, asset: { _type: 'reference', _ref: id } };
  };
  projects.forEach((project, index) => {
    const { cover, gallery, links, outcome, slug, ...fields } = project;
    documents.unshift({
      _id: `project-${index}`, _type: 'project', ...fields, order: index, slug: { _type: 'slug', current: slug },
      ...(outcome && { outcome }),
      ...(cover && { cover: stored(cover, `cover-${index}`) }),
      ...(gallery.length > 0 && { gallery: gallery.map((image, item) => stored(image, `gallery-${index}-${item}`)) }),
      ...(links.length > 0 && { links }),
    });
  });
  for (const prefix of ['drafts', 'versions.release']) {
    documents.push({ _id: `${prefix}.project-0`, _type: 'project', order: -1, slug: { current: 'must-not-appear' } });
  }
  return documents;
}

test('localization preserves exact copy and never substitutes English', () => {
  const copy = { en: '  Original punctuation!  ', tr: 'Türkçe.' };
  assert.equal(localize(copy, 'en', 'copy'), copy.en);
  assert.equal(localize(copy, 'tr', 'copy'), copy.tr);
  for (const value of [null, undefined, [], { en: 'English only' }, { en: 'English', tr: '  ' }]) {
    assert.throws(() => localize(value, 'tr', 'copy'), /copy.tr/);
  }
});

test('valid content retains copy and education order, including current education', () => {
  const content = validContent();
  assert.deepEqual(validateSiteContent(content), content);
  assert.deepEqual(validateSiteContent(content).aboutPage.education.map((entry) => entry.endYear), [null, 2024]);
});

test('any missing singleton, including unpublish, fails validation', () => {
  for (const key of ['siteSettings', 'homePage', 'aboutPage', 'contactPage']) {
    const content = { ...validContent(), [key]: null };
    assert.throws(() => validateSiteContent(content), new RegExp(key));
  }
});

test('both languages are required for every editorial localized field', () => {
  for (const locale of ['en', 'tr'] as const) {
    const paths = [
      'siteSettings.professionalTitle', 'homePage.heroDescription',
      'homePage.currently.studying', 'homePage.currently.learning', 'homePage.currently.workingOn',
      'homePage.contactCtaDescription', 'aboutPage.introduction',
      'aboutPage.education.0.institution', 'aboutPage.education.0.program', 'contactPage.description',
      'projects.0.title', 'projects.0.summary', 'projects.0.role', 'projects.0.period',
      'projects.0.technologies.1', 'projects.0.about', 'projects.0.contribution',
      'projects.1.outcome', 'projects.1.cover.alt', 'projects.1.gallery.0.alt', 'projects.1.links.0.label',
    ];
    for (const path of paths) {
      const content = validContent();
      let target: unknown = content;
      for (const key of path.split('.')) target = (target as Record<string, unknown>)[key];
      delete (target as Record<string, unknown>)[locale];
      assert.throws(() => validateSiteContent(content), new RegExp(`\\.${locale}`), path);
    }
  }
});

test('malformed settings and education fail with field-specific errors', () => {
  for (const [field, value] of [['email', 'invalid'], ['githubUrl', 'javascript:alert(1)'], ['linkedinUrl', '/relative'], ['name', '  ']] as const) {
    const content = validContent();
    content.siteSettings[field] = value;
    assert.throws(() => validateSiteContent(content), new RegExp(field));
  }
  const content = validContent();
  content.aboutPage.education = [];
  assert.throws(() => validateSiteContent(content), /education/);
  for (const endYear of [2024, 2025.5, NaN]) {
    const content = validContent();
    content.aboutPage.education[0]!.endYear = endYear;
    assert.throws(() => validateSiteContent(content), /endYear/);
  }
});

test('projects reject missing, unsafe, duplicate or malformed values', () => {
  for (const projects of [undefined, null, []]) {
    assert.throws(() => validateSiteContent({ ...validContent(), projects }), /projects/);
  }
  for (const [field, value] of [
    ['slug', 'Marmara Rover'], ['slug', '../about'], ['slug', undefined], ['status', 'paused'], ['technologies', []],
    ['gallery', 'image'], ['links', [{ label: { en: 'a', tr: 'b' }, url: 'javascript:alert(1)' }]],
    ['cover', { alt: { en: 'a', tr: 'b' }, url: null, width: 1, height: 1 }],
    ['cover', { alt: { en: 'a', tr: 'b' }, url: 'https://example.invalid/a.jpg', width: 0, height: 1 }],
  ] as const) {
    const content = validContent() as unknown as { projects: Record<string, unknown>[] };
    content.projects[0]![field] = value;
    assert.throws(() => validateSiteContent(content), new RegExp(`projects\\[0\\]\\.${field}`), field);
  }
  const content = validContent();
  content.projects[1]!.slug = content.projects[0]!.slug;
  assert.throws(() => validateSiteContent(content), /share the slug/);
});

test('content loader validates unknown responses and exposes network failures', async () => {
  const content = validContent();
  assert.deepEqual(await getSiteContent(async (query) => {
    assert.equal(query, siteContentQuery);
    return content;
  }), content);
  await assert.rejects(getSiteContent(async () => null), /siteContent/);
  const cause = new Error('Test connection failed');
  await assert.rejects(getSiteContent(async () => { throw cause; }), (error: Error) => {
    assert.match(error.message, /Unable to read required published Sanity content/);
    assert.equal(error.cause, cause);
    return true;
  });
});

test('unconfigured live content access fails instead of returning scaffold data', async () => {
  await assert.rejects(getSiteContent(), (error: Error) => {
    assert.ok(error.cause instanceof Error);
    assert.match(error.cause.message, /SANITY_PROJECT_ID/);
    return true;
  });
});

test('GROQ returns only fixed published singleton IDs, keeping both locales and array order', async () => {
  const content = validContent();
  const { projects, ...singletons } = content;
  const dataset: Record<string, unknown>[] = Object.entries(singletons).flatMap(([type, fields]) => [
    { _id: type, _type: type, ...fields },
    { _id: `drafts.${type}`, _type: type, privateDraft: 'must not appear' },
    { _id: `versions.release.${type}`, _type: type, privateRelease: 'must not appear' },
    { _id: `other-${type}`, _type: type, duplicate: 'must not appear' },
  ]);
  dataset.push(...projectDocuments(projects));
  const result = await evaluate(parse(siteContentQuery), { dataset });
  // Absent optional lists are null in GROQ and normalized by validation.
  assert.deepEqual(validateSiteContent(await result.get()), content);
});

test('GROQ exposes an unpublished singleton as missing even when a draft remains', async () => {
  const { projects, ...singletons } = validContent();
  const dataset: Record<string, unknown>[] = Object.entries(singletons).map(([type, fields]) => ({
    _id: type === 'contactPage' ? 'drafts.contactPage' : type,
    _type: type, ...fields,
  }));
  dataset.push(...projectDocuments(projects));
  const result = await evaluate(parse(siteContentQuery), { dataset });
  const unpublished = await result.get();
  assert.equal(unpublished.contactPage, null);
  assert.throws(() => validateSiteContent(unpublished), /contactPage/);
});

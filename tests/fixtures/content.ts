import type { SiteContent } from '../../src/lib/sanity/types.ts';

// Synthetic test data only. Never seed or render it as portfolio content.
const localized = () => ({ en: 'Test English', tr: 'Test Türkçe' });

export function validContent(): SiteContent {
  return {
    siteSettings: {
      name: 'Test', professionalTitle: localized(), email: 'test@example.invalid',
      githubUrl: 'https://example.invalid/github', linkedinUrl: 'https://example.invalid/linkedin',
    },
    homePage: {
      heroDescription: localized(),
      currently: { studying: localized(), learning: localized(), workingOn: localized() },
      contactCtaDescription: localized(),
    },
    aboutPage: {
      introduction: localized(),
      education: [
        { institution: localized(), program: localized(), startYear: 2025, endYear: null },
        { institution: localized(), program: localized(), startYear: 2020, endYear: 2024 },
      ],
    },
    contactPage: { description: localized() },
    projects: [
      {
        title: localized(), slug: 'test-one', summary: localized(), role: localized(), period: localized(),
        status: 'ongoing', technologies: [localized(), localized()], about: localized(), contribution: localized(),
        outcome: null, cover: null, gallery: [], links: [],
      },
      {
        title: localized(), slug: 'test-two', summary: localized(), role: localized(), period: localized(),
        status: 'completed', technologies: [localized()], about: localized(), contribution: localized(),
        outcome: localized(),
        cover: { alt: localized(), url: 'https://example.invalid/cover.jpg', width: 1200, height: 800 },
        gallery: [{ alt: localized(), url: 'https://example.invalid/one.jpg', width: 800, height: 600 }],
        links: [{ label: localized(), url: 'https://example.invalid/repo' }],
      },
    ],
  };
}

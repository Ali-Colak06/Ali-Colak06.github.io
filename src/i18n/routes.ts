import type { Locale } from './config.ts';

export const routes = {
  home: { en: '/', tr: '/tr' },
  about: { en: '/about', tr: '/tr/about' },
  projects: { en: '/projects', tr: '/tr/projects' },
  contact: { en: '/contact', tr: '/tr/contact' },
} as const satisfies Record<string, Record<Locale, string>>;

export type Page = keyof typeof routes;

export function routeFor(page: Page, locale: Locale): string {
  return routes[page][locale];
}

/** Project slugs are shared by both languages. */
export function projectRoute(slug: string, locale: Locale): string {
  return `${routeFor('projects', locale)}/${slug}`;
}

/** Unknown URLs (including 404) have no equivalent content page. */
export function equivalentRoute(pathname: string, locale: Locale): string | undefined {
  const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  for (const page of Object.keys(routes) as Page[]) {
    if (routes[page].en === path || routes[page].tr === path) {
      return routeFor(page, locale);
    }
  }
  const slug = /^(?:\/tr)?\/projects\/([a-z0-9-]+)$/.exec(path)?.[1];
  return slug === undefined ? undefined : projectRoute(slug, locale);
}

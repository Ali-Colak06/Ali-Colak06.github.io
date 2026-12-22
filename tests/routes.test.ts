import assert from 'node:assert/strict';
import test from 'node:test';
import { requireLocale } from '../src/i18n/config.ts';
import { equivalentRoute, projectRoute, routeFor } from '../src/i18n/routes.ts';

test('all fixed routes preserve the page in both language directions', () => {
  for (const [page, en, tr] of [
    ['home', '/', '/tr'],
    ['about', '/about', '/tr/about'],
    ['projects', '/projects', '/tr/projects'],
    ['contact', '/contact', '/tr/contact'],
  ] as const) {
    assert.equal(routeFor(page, 'en'), en);
    assert.equal(routeFor(page, 'tr'), tr);
    assert.equal(equivalentRoute(en, 'tr'), tr);
    assert.equal(equivalentRoute(tr, 'en'), en);
    assert.equal(equivalentRoute(tr + '/', 'en'), en);
    assert.equal(equivalentRoute(en, 'en'), en);
  }
});

test('project pages keep the same project in both languages', () => {
  assert.equal(projectRoute('marmara-rover', 'en'), '/projects/marmara-rover');
  assert.equal(projectRoute('marmara-rover', 'tr'), '/tr/projects/marmara-rover');
  assert.equal(equivalentRoute('/projects/marmara-rover/', 'tr'), '/tr/projects/marmara-rover');
  assert.equal(equivalentRoute('/tr/projects/marmara-rover', 'en'), '/projects/marmara-rover');
});

test('unknown pages do not silently switch to Home', () => {
  for (const path of ['/404', '/missing', '/en/about', '/tr/hakkimda', '/projects/a/b', '/tr/projeler']) {
    assert.equal(equivalentRoute(path, 'tr'), undefined);
  }
});

test('locale context must be explicitly supported', () => {
  assert.equal(requireLocale('en'), 'en');
  assert.equal(requireLocale('tr'), 'tr');
  assert.throws(() => requireLocale(undefined), /Unsupported locale/);
  assert.throws(() => requireLocale('de'), /Unsupported locale/);
});

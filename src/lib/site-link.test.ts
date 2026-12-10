import test from 'node:test';
import assert from 'node:assert/strict';

import { canonicalHref } from './site-link.ts';

test('internal page links gain a trailing slash', () => {
  assert.equal(canonicalHref('/contact'), '/contact/');
  assert.equal(canonicalHref('/business-nodes/gauteng/sandton'), '/business-nodes/gauteng/sandton/');
  assert.equal(canonicalHref('/list-your-property#apply'), '/list-your-property/#apply');
  assert.equal(canonicalHref('/contact?topic=listing'), '/contact/?topic=listing');
});

test('links already canonical, or not page links, are unchanged', () => {
  for (const href of [
    '/',
    '/contact/',
    '/why-acosa/#acosa-approved',
    '#directory',
    'email',
    'whatsapp',
    '',
    'https://www.example.co.za/page',
    '//cdn.example.com/x',
    'mailto:info@example.co.za',
    'tel:+27123456789',
    '/files/application.pdf',
    '/api/keystatic',
    '/keystatic',
    '/_astro/x.js',
  ]) {
    assert.equal(canonicalHref(href), href);
  }
});

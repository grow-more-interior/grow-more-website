import assert from 'node:assert/strict';
import vm from 'node:vm';

const base = process.argv[2] || 'http://127.0.0.1:3000';
const pages = new Map();
const pending = ['/', '/shop', '/gallery', '/projects', '/blog', '/products', '/enquiry', '/services/home-interior', '/services/office-fit-out', '/services/modular-kitchen', '/services/wardrobes', '/services/false-ceiling', '/design-guides/modular-kitchen-cost-nepal', '/projects/3bhk-apartment-kathmandu'];
const failures = [];
while (pending.length) {
  const path = pending.shift();
  if (pages.has(path)) continue;
  const response = await fetch(new URL(path, base));
  const html = await response.text();
  pages.set(path, html);
  if (response.status !== 200) failures.push(`${path}: HTTP ${response.status}`);
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    if (href.startsWith('/') && !href.startsWith('//') && !pages.has(href) && !pending.includes(href)) pending.push(href);
  }
}
assert.deepEqual(failures, [], 'Internal navigation contains failed routes');
const home = pages.get('/');
const head = home.match(/<head>([\s\S]*?)<\/head>/)[1];
const consent = head.match(/<script id="consent-defaults">([\s\S]*?)<\/script>/)?.[1];
const bootstrap = head.match(/<script id="google-tag-manager">([\s\S]*?)<\/script>/)?.[1];
assert.ok(consent && bootstrap, 'GTM and consent must be present in the server-rendered head');
assert.ok(head.indexOf('consent-defaults') < head.indexOf('google-tag-manager'));
assert.ok(home.includes('<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5NQWM67T"'), 'GTM noscript fallback is present');
const injected = [];
const context = {
  localStorage: { removeItem() {} },
  document: {
    getElementsByTagName: () => [{ parentNode: { insertBefore: (script) => injected.push(script) } }],
    createElement: () => ({}),
  },
};
context.window = context;
vm.createContext(context);
vm.runInContext(consent, context);
vm.runInContext(bootstrap, context);
assert.equal(context.dataLayer[0][0], 'consent');
assert.equal(context.dataLayer[0][2].analytics_storage, 'denied');
assert.equal(context.dataLayer.at(-1).event, 'gtm.js');
assert.equal(injected.length, 1);
assert.equal(injected[0].src, 'https://www.googletagmanager.com/gtm.js?id=GTM-5NQWM67T');
assert.equal(injected[0].async, true);
assert.match(pages.get('/shop').replace(/<[^>]+>/g, ""), /Custom furniture, made to measure/);
assert.doesNotMatch(pages.get('/shop'), /Bestseller|Limited Edition|Add to Enquiry/);
for (const [path, html] of pages) {
  for (const match of html.matchAll(/https:\/\/wa.me\/(\d+)/g)) assert.equal(match[1], '9779840801600', path);
}
for (const [path, destination] of [['/blog', '/design-guides'], ['/news', '/about'], ...Array.from({ length: 6 }, (_, i) => [`/blog/${i + 1}`, '/design-guides']), ...Array.from({ length: 7 }, (_, i) => [`/projects/${i + 1}`, '/projects'])]) {
  const response = await fetch(new URL(path, base), { redirect: 'manual' });
  assert.equal(response.status, 301, path);
  assert.equal(response.headers.get('location'), destination, path);
}
for (const path of ['/projects/999', '/blog/999', '/collection/unknown']) {
  assert.equal((await fetch(new URL(path, base))).status, 404, path);
}
assert.ok(pages.get('/enquiry').includes('WhatsApp us'), 'Enquiry form must provide a direct WhatsApp path');
assert.ok(pages.get('/enquiry').includes('What do you need?'));
assert.ok(pages.get('/services/wardrobes').includes('Wardrobe design in Kathmandu'));
assert.ok(pages.get('/services/false-ceiling').includes('False ceiling design in Kathmandu'));
assert.ok(pages.get('/projects/3bhk-apartment-kathmandu').includes('3BHK apartment interior in the Kathmandu Valley'));
assert.match(pages.get('/collection/modern-minimalist'), /noindex/);
const rejectedOrigin = await fetch(new URL('/api/lead', base), {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
});
assert.equal(rejectedOrigin.status, 403);
const invalidLead = await fetch(new URL('/api/lead', base), {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: base }, body: '{}',
});
assert.equal(invalidLead.status, 400);
console.log(`PASS: ${pages.size} linked routes; GTM head placement, consent ordering and script injection; WhatsApp destinations; 301 redirects; new service and project routes; unknown IDs.`);

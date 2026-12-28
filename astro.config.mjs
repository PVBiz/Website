// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://www.pvbiz.co.za';

// Legacy pages served as static files from public/; they keep their exact URLs.
// Cloudflare Pages serves public/<name>.html at /<name> and 308-redirects the .html form,
// so the sitemap lists the extensionless URL.
const LEGACY_PAGES = ['privacy-policy', 'accountdata', 'chrome-extension-privacy-policy'].map(
  (p) => `${SITE}/${p}`
);

/** Map a site URL to the source file that produces it, for a git-based lastmod. */
/** @param {string} url */
function sourceFor(url) {
  const path = new URL(url).pathname;
  if (path.endsWith('.html')) return `public/${path.slice(1)}`;
  const slug = path.replace(/^\/|\/$/g, '');
  if (slug === '') return 'src/pages/index.astro';
  if (existsSync(`public/${slug}.html`)) return `public/${slug}.html`;
  const brand = slug.match(/^integrations\/([^/]+)$/);
  if (brand) return `src/content/integrations/${brand[1]}.md`;
  const versus = slug.match(/^compare\/([^/]+)$/);
  if (versus) return `src/content/compare/${versus[1]}.md`;
  for (const candidate of [`src/pages/${slug}.astro`, `src/pages/${slug}/index.astro`]) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

const today = new Date().toISOString().slice(0, 10);

/** @param {string} url */
function lastmodFor(url) {
  const file = sourceFor(url);
  if (!file) return today;
  try {
    const git = (/** @type {string[]} */ args) =>
      execFileSync('git', args, { encoding: 'utf8' }).trim();
    const out = git(['log', '-1', '--format=%cs', '--', file]);
    // Uncommitted (new or modified) files fall back to the build date.
    const dirty = git(['status', '--porcelain', '--', file]);
    return out && !dirty ? out : today;
  } catch {
    return today;
  }
}

// Sentences about connecting that the site must never publish again (I-0965). Each one sent
// people to a step PVBiz does not have. Checked on every built page and on llms.txt.
const RETIRED_CONNECT_WORDS = [
  // A share goes to admin@pvbiz.co.za, or on Solarman to the business PVBiz.
  'with the PVBiz account',
  // A Solar Assistant site is found by its name.
  'by its address',
  // Deye developer keys are for installers; home owners share the plant.
  'developer app credentials',
  // Deye is a share with admin@pvbiz.co.za, not a business authorisation.
  'Solarman/Deye',
  // Nobody is asked to read an ID out of a web address.
  'from the URL',
  'plant URL',
];

/** @type {import('astro').AstroIntegration} */
const connectWordsGuard = {
  name: 'connect-words-guard',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      const hits = [];
      for (const entry of readdirSync(root, { recursive: true })) {
        const file = String(entry);
        if (!file.endsWith('.html') && file !== 'llms.txt') continue;
        const text = readFileSync(join(root, file), 'utf8').replace(/\s+/g, ' ').toLowerCase();
        for (const words of RETIRED_CONNECT_WORDS) {
          if (text.includes(words.toLowerCase())) hits.push(`${file}: "${words}"`);
        }
      }
      if (hits.length > 0) {
        throw new Error(
          `Retired connect wording is back. Use the words of the brand's page in src/content/integrations.\n${hits.join('\n')}`
        );
      }
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      customPages: LEGACY_PAGES,
      filter: (page) => !page.endsWith('/404/'),
      serialize(item) {
        item.lastmod = lastmodFor(item.url);
        return item;
      },
    }),
    connectWordsGuard,
  ],
});

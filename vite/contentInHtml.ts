import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';
import content from '../src/content.json' with { type: 'json' };

/**
 * ===== SITE URL =====
 * The one place for the address of the site. Set it as "url" in src/content.json,
 * for example "https://example.com". Link previews need it to find the picture.
 */
const SITE_URL = content.meta.url.replace(/\/+$/, '');

const { meta, profile, work, education, write } = content;
const name = `${profile.firstName} ${profile.lastName}`;
const absolute = (path: string) => SITE_URL + path;
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function socialTags() {
  const tags = [
    ['og:type', 'website'],
    ['og:title', meta.title],
    ['og:description', meta.description],
    ['og:image', absolute(meta.ogImage)],
    ['og:image:width', '1200'],
    ['og:image:height', '630'],
    ['og:site_name', name],
    ...(SITE_URL ? [['og:url', `${SITE_URL}/`]] : []),
  ].map(([property, value]) => `<meta property="${property}" content="${escape(value!)}">`);
  tags.push('<meta name="twitter:card" content="summary_large_image">');
  if (SITE_URL) tags.push(`<link rel="canonical" href="${escape(SITE_URL)}/">`);
  return tags.join('\n    ');
}

function personData() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    givenName: profile.firstName,
    familyName: profile.lastName,
    description: meta.description,
    jobTitle: work.title,
    worksFor: { '@type': 'Organization', name: work.company },
    alumniOf: { '@type': 'CollegeOrUniversity', name: education.institute, alternateName: education.short },
    email: `mailto:${profile.email}`,
    ...(SITE_URL && { url: `${SITE_URL}/` }),
    sameAs: write.links.map((link) => link.href).filter((href) => href.startsWith('http')),
  };
  return `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`;
}

/** Fills the %PLACEHOLDERS% in the HTML files, so their text also comes from content.json. */
export function contentInHtml(): Plugin {
  const themeScript = readFileSync(new URL('./theme-init.js', import.meta.url), 'utf8').replace(/^\/\/.*\n/, '');
  const values: Record<string, () => string> = {
    TITLE: () => escape(meta.title),
    DESCRIPTION: () => escape(meta.description),
    NAME: () => escape(name),
    SOCIAL_TAGS: socialTags,
    PERSON_DATA: personData,
    THEME_SCRIPT: () => `<script>\n${themeScript}</script>`,
  };
  return {
    name: 'content-in-html',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace(/%([A-Z_]+)%/g, (all, key: string) => values[key]?.() ?? all),
    },
  };
}

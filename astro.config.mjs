// @ts-check
import { defineConfig } from 'astro/config';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Op GitHub Pages zet de workflow SITE en BASE_PATH (bv. /passion-project-blog).
// Lokaal blijft alles gewoon op "/".
const site = process.env.SITE || undefined;
const base = process.env.BASE_PATH || '/';
const prefix = base.replace(/\/$/, '');

/**
 * Links en media in markdown-posts (bv. /videos/test.mp4 of /posts/...) beginnen met "/".
 * Na de build krijgen die het base-pad, zodat ze ook op GitHub Pages werken.
 * @returns {import('astro').AstroIntegration}
 */
function prefixRootLinks() {
  return {
    name: 'prefix-root-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (!prefix) return;
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
        const re = new RegExp(`(\\s(?:href|src|poster)=["'])/(?!/|${prefix.slice(1)}/)`, 'g');
        await Promise.all(
          files.map(async (f) => {
            const path = join(root, f);
            const html = await readFile(path, 'utf8');
            const out = html.replace(re, `$1${prefix}/`);
            if (out !== html) await writeFile(path, out);
          }),
        );
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site,
  base,
  integrations: [prefixRootLinks()],
});

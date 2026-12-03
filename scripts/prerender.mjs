import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

// Keep the temporary ESM bundle inside the package so it resolves the same React.
const outDir = await mkdtemp(resolve('node_modules/.faura-prerender-'));
try {
  await build({
    publicDir: false,
    build: { ssr: 'src/entry-server.tsx', outDir, copyPublicDir: false },
  });
  const { render, structuredData } = await import(pathToFileURL(join(outDir, 'entry-server.js')));
  const path = resolve('dist/index.html');
  const template = await readFile(path, 'utf8');
  const canonical = template.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical || !template.includes('<div id="root"></div>')) throw new Error('Missing canonical or React root');
  const data = JSON.stringify(structuredData(canonical)).replaceAll('<', '\\u003c');
  const html = template.replace('</head>', () => `<script type="application/ld+json">${data}</script>\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
  await writeFile(path, html);
} finally {
  await rm(outDir, { recursive: true, force: true });
}

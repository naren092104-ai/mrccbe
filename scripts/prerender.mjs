import { createElement } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { PassThrough } from 'node:stream';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = resolve(projectRoot, 'dist');
const vite = await createServer({
  configFile: resolve(projectRoot, 'vite.config.ts'),
  root: projectRoot,
  server: { middlewareMode: true },
  appType: 'custom',
});

function renderApp(App) {
  return new Promise((resolveMarkup, rejectMarkup) => {
    const chunks = [];
    const output = new PassThrough();
    output.on('data', (chunk) => chunks.push(chunk));
    output.on('end', () =>
      resolveMarkup(Buffer.concat(chunks).toString('utf8'))
    );
    output.on('error', rejectMarkup);

    let stream;
    stream = renderToPipeableStream(createElement(App), {
      onAllReady() {
        stream.pipe(output);
      },
      onShellError: rejectMarkup,
      onError(error) {
        console.error('React prerender error:', error);
      },
    });
  });
}

try {
  const [{ default: App }, { SEO_PAGES }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/lib/seo.ts'),
  ]);

  for (const [pathname] of Object.entries(SEO_PAGES)) {
    const htmlPath =
      pathname === '/'
        ? resolve(outputRoot, 'index.html')
        : pathname === '/404'
          ? resolve(outputRoot, '404.html')
          : resolve(outputRoot, pathname.slice(1), 'index.html');
    let html = await readFile(htmlPath, 'utf8');

    globalThis.__MRC_PRERENDER_PATH__ = pathname;
    const markup = await renderApp(App);
    const rootPlaceholder = '<div id="root"></div>';
    if (!html.includes(rootPlaceholder)) {
      throw new Error(`Could not find the app root in ${htmlPath}`);
    }

    html = html.replace(
      rootPlaceholder,
      `<div id="root" data-prerendered>${markup}</div>`
    );
    await mkdir(dirname(htmlPath), { recursive: true });
    await writeFile(htmlPath, html);
    console.log(`Prerendered ${pathname}`);
  }
} finally {
  delete globalThis.__MRC_PRERENDER_PATH__;
  await vite.close();
}
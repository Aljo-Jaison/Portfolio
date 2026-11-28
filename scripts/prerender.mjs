import fs from 'node:fs';
import path from 'node:path';
import { Writable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import React from 'react';
import { renderToPipeableStream } from 'react-dom/server';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const BASE_URL = 'https://aljokjportfolio.vercel.app';

const ROUTES = [
  {
    route: '/',
    title: 'Aljo K J — UI/UX & Product Designer | Portfolio',
    description:
      'Portfolio of Aljo K J, UI/UX & Product Designer crafting scalable design systems, AI SaaS products, and accessible web experiences.',
  },
  {
    route: '/works',
    title: 'Case Studies & Works | Aljo K J — UI/UX & Product Designer',
    description:
      'Explore product design case studies by Aljo K J across AI commerce (Columsprout AI), EdTech (Tutoz), institutional web (CEK), and B2B engineering (MK SKAB).',
  },
  {
    route: '/about',
    title: 'About Me & Journey | Aljo K J — UI/UX & Product Designer',
    description:
      'Learn about Aljo K J’s design background, leadership in IEEE & GDG, toolchain, and approach to human-centered product design.',
  },
  {
    route: '/contact',
    title: 'Contact & Discovery Call | Aljo K J — UI/UX & Product Designer',
    description:
      'Get in touch with Aljo K J for product design roles, freelance collaborations, or discovery calls.',
  },
  {
    route: '/case-study/columsprout',
    title: 'Columsprout AI Case Study | Aljo K J — Product Designer',
    description:
      '0-to-1 AI commerce SaaS platform and storefront assistant UX case study by Aljo K J.',
  },
  {
    route: '/case-study/tutoz',
    title: 'Tutoz AI Learning App Case Study | Aljo K J — Product Designer',
    description:
      'AI-powered STEM learning mobile app designed in collaboration with IIT Palakkad.',
  },
  {
    route: '/case-study/ceknpy',
    title: 'CEK Institutional Portal Case Study | Aljo K J — Product Designer',
    description:
      'End-to-end UX redesign and responsive frontend build for College of Engineering Karunagappally.',
  },
  {
    route: '/case-study/mkskab',
    title: 'MK SKAB General Constructions Case Study | Aljo K J — Product Designer',
    description:
      'B2B corporate web presence and heavy machinery fleet catalog UX case study by Aljo K J.',
  },
];

function injectRouteMeta(html, { route, title, description }) {
  const canonicalUrl = `${BASE_URL}${route === '/' ? '/' : route}`;
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonicalUrl}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonicalUrl}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta name="twitter:url" content=")[^"]*(")/, `$1${canonicalUrl}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${description}$2`);
}

function renderAppToHtml(element) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    const writable = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.from(chunk));
        callback();
      },
    });
    writable.on('finish', () => {
      resolve(Buffer.concat(chunks).toString('utf-8'));
    });

    const { pipe } = renderToPipeableStream(element, {
      onAllReady() {
        pipe(writable);
      },
      onError(err) {
        reject(err);
      },
    });
  });
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });

  try {
    const { default: App } = await vite.ssrLoadModule('/src/App.jsx');

    for (const item of ROUTES) {
      globalThis.__SSR_PATH__ = item.route;
      const appHtml = await renderAppToHtml(React.createElement(App));
      let pageHtml = injectRouteMeta(template, item);
      pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

      const outFile =
        item.route === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, item.route.slice(1), 'index.html');

      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, pageHtml, 'utf-8');
      console.log(`Prerendered: ${item.route} -> ${path.relative(rootDir, outFile)} (${(pageHtml.length / 1024).toFixed(1)} KB)`);
    }
  } finally {
    delete globalThis.__SSR_PATH__;
    await vite.close();
  }
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});

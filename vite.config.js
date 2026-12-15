import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { getMetadata, pages } from './src/data/metadata.js'

function renderPage(template, pathname) {
  const { title, ...tags } = getMetadata(pathname)
  const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  const meta = Object.entries(tags).map(([key, value]) => {
    const attr = key.startsWith('og:') ? 'property' : 'name'
    return `<meta ${attr}="${key}" content="${escape(value)}" />`
  })
  return template.replace('<title>Enactus EC</title>', [`<title>${escape(title)}</title>`, ...meta].join('\n    '))
}

function pageMetadata() {
  return {
    name: 'page-metadata',
    transformIndexHtml(html, context) {
      return context.server ? renderPage(html, context.path) : html
    },
    // Mirror static hosting in the production preview, including the HTTP status.
    configurePreviewServer(server) {
      const errorPage = readFileSync(resolve(server.config.build.outDir, '404.html'))
      server.middlewares.use((req, res, next) => {
        const pathname = req.url.split('?')[0].replace(/\/+$/, '') || '/'
        if (pages[pathname]) {
          req.url = pathname === '/' ? '/index.html' : pathname + '.html'
        } else if (req.headers.accept?.includes('text/html') || !pathname.includes('.')) {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end(errorPage)
          return
        }
        next()
      })
    },
    writeBundle({ dir }) {
      const template = readFileSync(resolve(dir, 'index.html'), 'utf8')
      for (const path of Object.keys(pages)) {
        const file = resolve(dir, path === '/' ? 'index.html' : path.slice(1) + '.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, renderPage(template, path))
      }
      writeFileSync(resolve(dir, '404.html'), renderPage(template, '/404'))
      copyFileSync('src/media/team-960.jpg', resolve(dir, 'team-preview.jpg'))
    },
  }
}

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), pageMetadata()],
}))

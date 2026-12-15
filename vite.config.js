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
    writeBundle({ dir }) {
      const template = readFileSync(resolve(dir, 'index.html'), 'utf8')
      for (const path of Object.keys(pages)) {
        const file = resolve(dir, path === '/' ? 'index.html' : path.slice(1) + '.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, renderPage(template, path))
      }
      copyFileSync('src/media/team-960.jpg', resolve(dir, 'team-preview.jpg'))
    },
  }
}

export default defineConfig({
  plugins: [react(), pageMetadata()],
})

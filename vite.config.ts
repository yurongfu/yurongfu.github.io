import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// GitHub Pages has no rewrites, so give each client-side route its own copy of
// index.html (Pages serves /arcana from arcana.html) and use it as the 404 page too.
function staticRouteFallbacks(routes: string[]): Plugin {
  let outDir = 'dist'
  return {
    name: 'static-route-fallbacks',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = resolve(outDir, 'index.html')
      for (const route of routes) copyFileSync(index, resolve(outDir, `${route}.html`))
      copyFileSync(index, resolve(outDir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticRouteFallbacks(['arcana'])],
})

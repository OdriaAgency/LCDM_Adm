import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Injeta no index.html a URL pública e a diretiva de indexação.
 * Em modo demonstração (padrão) o site é marcado como noindex.
 */
function htmlEnv(siteUrl: string, demo: boolean): Plugin {
  return {
    name: 'fm-html-env',
    transformIndexHtml(html) {
      return html
        .replaceAll('__SITE_URL__', siteUrl)
        .replaceAll('__ROBOTS__', demo ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || env.SITE_URL || 'https://example.com').replace(/\/$/, '')
  const demo = (env.VITE_DEMO_MODE ?? env.DEMO_MODE ?? 'true') !== 'false'

  return {
    plugins: [react(), tailwindcss(), htmlEnv(siteUrl, demo)],
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
      __DEMO_MODE__: JSON.stringify(demo),
    },
    build: {
      target: 'es2022',
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (!id.includes('node_modules')) return
            if (/framer-motion|motion-dom|motion-utils/.test(id)) return 'motion'
            if (id.includes('react-router')) return 'router'
            if (/[\\/]react(-dom)?[\\/]|scheduler/.test(id)) return 'react'
          },
        },
      },
    },
  }
})

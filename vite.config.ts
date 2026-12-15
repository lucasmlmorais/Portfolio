import { copyFile, mkdir } from 'node:fs/promises'
import { defineConfig, type Plugin } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { PAGE_PATHS, SUPPORTED_LOCALES } from './src/routing'

function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

// GitHub Pages serves real directory indexes with 200 on direct visits.
function pagesEntryPoints(): Plugin {
  return {
    name: 'pages-entry-points',
    apply: 'build',
    async writeBundle({ dir }) {
      if (!dir) throw new Error('Expected a directory output for GitHub Pages')

      const appEntry = path.join(dir, 'index.html')
      await copyFile(appEntry, path.join(dir, '404.html'))

      await Promise.all(SUPPORTED_LOCALES.flatMap((locale) =>
        Object.values(PAGE_PATHS).map(async (pagePath) => {
          const target = path.join(dir, locale, pagePath)
          await mkdir(target, { recursive: true })
          await copyFile(appEntry, path.join(target, 'index.html'))
        }),
      ))
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    pagesEntryPoints(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  base: '/Portfolio/',
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})

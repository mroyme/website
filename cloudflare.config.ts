import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'website',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    compatibilityDate: '2026-08-04',
    compatibilityFlags: ['global_fetch_strictly_public'],
    workersDev: false,
    previewUrls: true,
    assets: { notFoundHandling: '404-page' },
    env: {
      ASSETS: bindings.assets(),
    },
    observability: { enabled: true },
  },
})

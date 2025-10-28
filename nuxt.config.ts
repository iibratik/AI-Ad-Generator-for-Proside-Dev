// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  devtools: { enabled: true },
  modules: [
    '@nuxt/ui',
    '@vite-pwa/nuxt',
    '@pinia/nuxt',
  ],
  app: {
    head: {


      link: [
        {
          rel: 'apple-touch-icon',
          href: '/icons/icon-152x152.png',
          sizes: '152x152'
        }
      ],
      meta: [
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
      ]
    }
  },
  pwa: {
    manifest: {
      name: 'Ai Ad generator for Prosight dev',
      short_name: 'AI Ad generator',
      description: 'Small ad application (Test Task for Prosight dev)',
      theme_color: '#ffffff',
      icons: [

        {
          src: '/icons/icon-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },

        {
          src: '/icons/icon-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },

      ],
    },
    workbox: {
      navigateFallback: '/',
      runtimeCaching: [
        {
          urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
          handler: 'CacheFirst', // Кэшируем шрифты и берем их из кэша, если есть
          options: {
            cacheName: 'google-fonts-cache',
            expiration: {
              maxEntries: 10,
              maxAgeSeconds: 60 * 60 * 24 * 365,
            },
          },
        },
      ],
    },
    client: {
      installPrompt: true,
    },
    devOptions: {
      enabled: true,
    },
  },
  runtimeConfig: {
    geminiApiKey: process.env.GEMINI_API_KEY, // Приватный ключ
  }
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-12-14',

  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@nuxt/ui',
    '@nuxt/fonts',
    '@nuxt/image',
  ],

  devtools: { enabled: true },

  // SSR for SEO
  ssr: true,

  // Generate static site
  nitro: {
    preset: 'static',
  },

  // App config
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
    },
  },

  // Fonts
  fonts: {
    families: [
      { name: 'Inter', provider: 'google' },
    ],
  },

  // Image optimization
  image: {
    quality: 80,
    format: ['webp'],
  },

  // CSS
  css: ['~/assets/css/main.css'],

  // TypeScript
  typescript: {
    strict: true,
    typeCheck: false, // Disabled due to @nuxt/ui library type issues
  },
})

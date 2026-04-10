// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },

  modules: ["@nuxtjs/tailwindcss"],

  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      htmlAttrs: { lang: "fr" },
    },
  },

  // Nuxt 4 - future compat
  future: {
    compatibilityVersion: 4,
  },

  // CSS global
  css: ["~~/assets/css/main.css"],

  // Vercel-ready
  nitro: {
    preset: "vercel-static",
  },

  // SSG - zéro backend
  ssr: true,
  routeRules: {
    "/**": { prerender: true },
  },
})

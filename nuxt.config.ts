
// https://nuxt.com/docs/api/configuration/nuxt-config

import { defineNuxtConfig } from 'nuxt/config'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',

  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  app: {
    baseURL: '/Portfolio/'
  }
})

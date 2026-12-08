// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  // Server-only settings for the contact form (never sent to the browser).
  // Fill them in with NUXT_CONTACT_EMAIL_USER, NUXT_CONTACT_EMAIL_PASSWORD and
  // NUXT_CONTACT_EMAIL_TO in a .env file or your host's environment settings.
  runtimeConfig: {
    contactEmail: {
      user: '',
      password: '',
      to: ''
    }
  },
  postcss: {
    plugins: {
      'tailwindcss/nesting': false
    }
  },
  app: {
    // Fade between pages; the particles and navbar in the layout stay put.
    // Styles are the .page-* classes in main.css.
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      // Apply the saved light/dark choice before the page is drawn, so it
      // doesn't flash the dark theme first (see ThemeToggle.vue).
      script: [
        {
          innerHTML: "try{var t=localStorage.getItem('theme');if(t==='portfolio-light'||t==='portfolio'){document.documentElement.dataset.theme=t}}catch(e){}",
          tagPosition: 'head'
        }
      ],
      link: [
        // ?v=3 makes browsers fetch the KG favicon instead of a cached old one.
        { rel: 'icon', type: 'image/x-icon', sizes: '16x16 32x32 48x48', href: '/favicon.ico?v=3' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap'
        }
      ]
    }
  }
})

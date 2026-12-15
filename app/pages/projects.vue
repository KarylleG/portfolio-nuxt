<script setup lang="ts">
useHead({ title: 'Projects | Karylle Gimalalud' })
useSeoMeta({
  description: 'Projects built by Karylle Gimalalud.',
  ogTitle: 'Projects | Karylle Gimalalud',
  ogDescription: 'Projects built by Karylle Gimalalud.',
  ogImage: '/pictures/gimalalud-website-logo.png',
  twitterCard: 'summary'
})

// To add a project, put a 16:9 image in public/pictures and copy an entry below.
const projects = [
  {
    title: 'SweetSpend',
    description: 'An Android expense tracker that makes budgeting sweet and simple. Log income and expenses, follow a monthly budget, and see your balance and recent transactions on one dashboard.',
    image: '/pictures/project-sweetspend.webp',
    alt: 'SweetSpend welcome, dashboard and new entry screens shown on three phones',
    technologies: ['Android Studio', 'SQLite']
  },
  {
    title: 'Monita',
    description: 'A web platform for Monito-Monita gift exchanges. Join events, share wishlists, and reveal who you are gifting after a fair, secret draw.',
    image: '/pictures/project-monita.webp',
    alt: 'Monita home page, gift exchange dashboard and Monito/Monita reveal screens',
    technologies: ['Nuxt', 'Vue.js', 'TypeScript', 'MongoDB']
  }
]
</script>

<template>
  <div class="page-section projects-page">
    <section class="tech-intro">
      <PageTitle text="Projects" />
      <p>Here are some of the projects I have built while learning and exploring new technologies:</p>
    </section>
    <section class="project-grid" aria-label="Project list">
      <ProjectCard v-for="project in projects" v-reveal :key="project.title" v-bind="project" />
    </section>
  </div>
</template>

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
    title: 'Portfolio Website',
    description: 'A responsive personal portfolio with light and dark themes, a certificate viewer, and a contact form that sends messages by email.',
    image: '/pictures/project-portfolio-website.webp',
    alt: 'About page of the portfolio website in its dark theme',
    technologies: ['Nuxt', 'Vue.js', 'TypeScript', 'Tailwind CSS']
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

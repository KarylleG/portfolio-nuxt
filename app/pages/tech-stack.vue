<script setup lang="ts">
useHead({ title: 'Tech Stack | Karylle Gimalalud' })
useSeoMeta({
  description: 'Technologies and development tools Karylle Gimalalud has experience with.',
  ogTitle: 'Tech Stack | Karylle Gimalalud',
  ogDescription: 'Technologies and development tools Karylle Gimalalud has experience with.',
  ogImage: '/pictures/gimalalud-website-logo.png',
  twitterCard: 'summary'
})

const technologies = [
  { name: 'Java', image: '/pictures/java-logo.webp', alt: 'Java Logo', category: 'frontend' as const },
  { name: 'HTML', image: '/pictures/html-logo.webp', alt: 'HTML Logo', category: 'frontend' as const },
  { name: 'CSS', image: '/pictures/css-logo.webp', alt: 'CSS Logo', category: 'frontend' as const },
  { name: 'JavaScript', image: '/pictures/javascript-logo.webp', alt: 'JavaScript Logo', category: 'frontend' as const },
  { name: 'Vue.js', image: '/pictures/vuejs-logo.webp', alt: 'Vue.js Logo', category: 'frontend' as const },
  { name: 'SQL', image: '/pictures/mysql-logo.webp', alt: 'SQL Logo', category: 'database' as const },
  { name: 'PostgreSQL', image: '/pictures/postgresql-logo.webp', alt: 'PostgreSQL Logo', category: 'database' as const },
  { name: 'MongoDB', image: '/pictures/mongodb-logo.webp', alt: 'MongoDB Logo', category: 'database' as const },
  { name: 'VS Code', image: '/pictures/visual-studio-code-logo.webp', alt: 'Visual Studio Code Logo', category: 'devtools' as const },
  { name: 'Android Studio', image: '/pictures/android-studio-logo.webp', alt: 'Android Studio Logo', category: 'devtools' as const },
  { name: 'SSMS', image: '/pictures/sql-server-management-studio-logo.webp', alt: 'SQL Server Management Studio Logo', category: 'devtools' as const },
  { name: 'Git', image: '/pictures/git-logo.webp', alt: 'Git Logo', category: 'devtools' as const },
  { name: 'GitHub', image: '/pictures/github-logo.webp', alt: 'GitHub Logo', category: 'devtools' as const },
  { name: 'Nuxt', image: '/pictures/nuxt-logo.webp', alt: 'Nuxt Logo', category: 'frameworks' as const },
  { name: 'TypeScript', image: '/pictures/typescript-logo.webp', alt: 'TypeScript Logo', category: 'frameworks' as const },
  { name: 'Render', image: '/pictures/render-logo.svg', alt: 'Render Logo', category: 'deployment' as const },
  { name: 'Vercel', image: '/pictures/vercel-logo.svg', alt: 'Vercel Logo', category: 'deployment' as const }
]

const categoryLabels = [
  { label: 'Frontend', category: 'frontend' },
  { label: 'Database', category: 'database' },
  { label: 'Development Tools', category: 'devtools' },
  { label: 'Frameworks', category: 'frameworks' },
  { label: 'Deployment', category: 'deployment' }
]
</script>

<template>
  <div class="page-section tech-page">
    <section class="tech-intro">
      <PageTitle text="Tech Stack" />
      <p>Here are some of the technologies and tools that I have experience with:</p>
    </section>
    <section class="tech-legends" aria-label="Technology categories">
      <div v-for="category in categoryLabels" :key="category.category" class="tech-legend" :class="category.category">
        <h4>{{ category.label }}</h4>
      </div>
    </section>
    <section class="tech-grid">
      <TechStackCard v-for="technology in technologies" v-reveal :key="technology.name" v-bind="technology" />
    </section>
  </div>
</template>

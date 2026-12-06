<script setup lang="ts">
useHead({ title: 'Home | Karylle Gimalalud' })
useSeoMeta({
  description: 'Karylle Gimalalud portfolio and professional profile.',
  ogTitle: 'Home | Karylle Gimalalud',
  ogDescription: 'Karylle Gimalalud portfolio and professional profile.',
  ogImage: '/pictures/about-me-profile-og.jpg',
  twitterCard: 'summary'
})
</script>

<template>
  <div>
    <ThemeToggle class="theme-toggle-corner" />
    <HomeHero />
  </div>
</template>

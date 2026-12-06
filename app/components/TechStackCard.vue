<script setup lang="ts">
defineProps<{
  name: string
  image: string
  alt: string
  category: 'frontend' | 'database' | 'devtools' | 'frameworks' | 'deployment'
}>()
</script>

<template>
  <article class="tech-card" :class="category">
    <img :src="image" :alt="alt" width="52" height="52" loading="lazy" decoding="async">
    <h3>{{ name }}</h3>
  </article>
</template>

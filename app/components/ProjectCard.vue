<script setup lang="ts">
defineProps<{
  title: string
  description: string
  image: string
  alt: string
  technologies: string[]
}>()
</script>

<template>
  <article class="project-card">
    <img :src="image" :alt="alt" width="1280" height="720" loading="lazy" decoding="async">
    <div class="project-card-body">
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
      <ul class="project-tags" aria-label="Technologies used">
        <li v-for="technology in technologies" :key="technology">{{ technology }}</li>
      </ul>
    </div>
  </article>
</template>

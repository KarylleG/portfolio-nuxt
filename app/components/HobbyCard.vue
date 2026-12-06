<script setup lang="ts">
defineProps<{
  title: string
  description: string
  icon: string
}>()
</script>

<template>
  <article class="hobby-card">
    <span class="hobby-icon" aria-hidden="true">
      <i :class="['fa-solid', icon]" />
    </span>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </article>
</template>

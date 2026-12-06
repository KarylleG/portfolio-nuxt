<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const statusCode = computed(() => props.error?.status || 404)
const isNotFound = computed(() => statusCode.value === 404)
const title = computed(() => (isNotFound.value ? 'Page Not Found' : 'Something Went Wrong'))
const description = computed(() => (isNotFound.value
  ? 'The page you are looking for doesn’t exist or may have been moved.'
  : 'An unexpected error occurred. Please try again in a moment.'))

useHead({ title: () => `${title.value} | Karylle Gimalalud` })

const goHome = () => clearError({ redirect: '/' })
const goToContact = () => clearError({ redirect: '/contact-me' })
</script>

<template>
  <NuxtLayout>
    <section class="error-page" aria-labelledby="error-title">
      <p class="error-code" aria-hidden="true">{{ statusCode }}</p>
      <h1 id="error-title" class="error-title">
        <span class="sr-only">Error {{ statusCode }}: </span>{{ title }}
      </h1>
      <p class="error-description">{{ description }}</p>
      <div class="error-actions">
        <button class="error-button error-button-primary" type="button" @click="goHome">Back to Home</button>
        <button class="error-button" type="button" @click="goToContact">Contact Me</button>
      </div>
    </section>
  </NuxtLayout>
</template>

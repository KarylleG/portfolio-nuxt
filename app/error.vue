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

<style scoped>
/* Fill the screen below the 65px navbar and center everything. */
.error-page {
  display: flex;
  box-sizing: border-box;
  min-height: calc(100vh - 65px);
  min-height: calc(100svh - 65px);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px 80px;
  color: #E0E0E0;
  text-align: center;
}

/* The big number: light at the top fading to gray, so it reads as a backdrop for the title. */
.error-code {
  background: linear-gradient(180deg, #F5F5F5 0%, #7D7D7D 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-family: 'Poppins', sans-serif;
  font-size: clamp(7rem, 4.5rem + 14vw, 15rem); /* about 140px on phones, 240px on wide screens */
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 0.9;
  user-select: none;
}

.error-title {
  margin-top: 16px;
  font-family: 'Poppins', sans-serif;
  font-size: var(--fs-section-title);
  font-weight: 700;
}

.error-description {
  max-width: 460px;
  margin-top: 10px;
  color: #B5B5B5;
  font-size: var(--fs-body);
  line-height: 1.6;
}

.error-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}

/* Same pills as the rest of the site: light filled for the main action, gray for the other. */
.error-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 160px;
  height: 42px;
  border: 0;
  border-radius: 999px;
  padding: 0 22px;
  background: #404040;
  color: #E0E0E0;
  cursor: pointer;
  font-family: 'Inter', sans-serif;
  font-size: 15px;
  font-weight: 500;
}

.error-button:hover {
  background: #5A5A5A;
  color: #FFFFFF;
  transform: translateY(-1px);
}

.error-button-primary {
  background: #E0E0E0;
  color: #2B2B2B;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.error-button-primary:hover {
  background: #FFFFFF;
  color: #2B2B2B;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
}

.error-button:focus-visible {
  outline: 2px solid #FFFFFF;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: no-preference) {
  .error-button {
    transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
  }
}
</style>

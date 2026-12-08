<script setup lang="ts">
useHead({ title: 'Contact Me | Karylle Gimalalud' })
useSeoMeta({
  description: 'Send Karylle Gimalalud a message or connect on LinkedIn and GitHub.',
  ogTitle: 'Contact Me | Karylle Gimalalud',
  ogDescription: 'Send Karylle Gimalalud a message or connect on LinkedIn and GitHub.',
  ogImage: '/pictures/gimalalud-website-logo.png',
  twitterCard: 'summary'
})
</script>

<template>
  <section class="contact-section">
    <div class="contact-text">
      <PageTitle text="Get in Touch!" />
      <p>Hi there! I’d love to hear from you and get to know you better. Whether you have questions, ideas, or just want to say hello, feel free to reach out. I enjoy connecting with people and sharing thoughts on anything interesting. Don’t hesitate to drop a message anytime—I’m always happy to chat. Looking forward to hearing from you soon!</p>
      <div class="social-links">
        <SocialLinkButton label="LinkedIn" image="/pictures/linkedin-logo.webp" url="https://www.linkedin.com/in/karylle-gimalalud-b8ab68400/" />
        <SocialLinkButton label="GitHub" image="/pictures/github-logo.webp" url="https://github.com/KarylleG" />
      </div>
    </div>
    <ContactForm v-reveal />
  </section>
</template>

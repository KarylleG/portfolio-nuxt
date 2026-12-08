<script setup lang="ts">
useHead({
  title: 'Certifications | Karylle Gimalalud',
  link: [{ rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css' }]
})
useSeoMeta({
  description: 'Professional and course certifications earned by Karylle Gimalalud.',
  ogTitle: 'Certifications | Karylle Gimalalud',
  ogDescription: 'Professional and course certifications earned by Karylle Gimalalud.',
  ogImage: '/pictures/gimalalud-certification-og.jpg',
  twitterCard: 'summary'
})

const professionalCertificates = [
  { title: 'Microsoft Office Specialist', image: '/pictures/gimalalud-certification-ms-word-associate.webp', alt: 'MOS Certificate', verification: 'wAPrS-2FN4', verifyUrl: 'https://www.certiport.com/portal/pages/credentialverification.aspx', provider: 'Certiport' },
  { title: 'Microsoft Office Specialist', image: '/pictures/gimalalud-certification-ms-excel-associate.webp', alt: 'MOS Certificate', verification: 'E7vR-4WVv', verifyUrl: 'https://www.certiport.com/portal/pages/credentialverification.aspx', provider: 'Certiport' },
  { title: 'Database', image: '/pictures/gimalalud-certification-database.webp', alt: 'Database Certificate', verification: 'w6phv-48e2', verifyUrl: 'https://www.certiport.com/portal/pages/credentialverification.aspx', provider: 'Certiport' }
]

const courseCertificates = [
  { title: 'Software Engineering', image: '/pictures/gimalalud-certification-saylor-software-engineering.webp', alt: 'Software Engineering Certificate', verification: '8335351152KG', verifyUrl: 'https://learn.saylor.org/admin/tool/certificate/index.php', provider: 'Saylor' },
  { title: 'Modern Database', image: '/pictures/gimalalud-certification-saylor-modern-database.webp', alt: 'Modern Database Certificate', verification: '9868071098KG', verifyUrl: 'https://learn.saylor.org/admin/tool/certificate/index.php', provider: 'Saylor' },
  { title: 'Python Essentials 1', image: '/pictures/gimalalud-certification-cisco-python-essentials-1.webp', alt: 'Python Essentials 1 Certificate', verifyUrl: 'https://www.credly.com/badges/db5e5a04-7fe3-458e-829f-13dfa299c7f4/public_url', provider: 'Cisco Networking Academy' },
  { title: 'Networking Basics', image: '/pictures/gimalalud-certification-cisco-networking-basics.webp', alt: 'Networking Basics Certificate', verifyUrl: 'https://www.credly.com/badges/c5b88409-f414-42e8-8fb7-60c1f06a5e63/public_url', provider: 'Cisco Networking Academy' }
]

const lightboxImage = ref<string | null>(null)
const lightboxTitle = ref('')

const openLightbox = (image: string, title: string) => {
  lightboxImage.value = image
  lightboxTitle.value = title
}

const closeLightbox = () => {
  lightboxImage.value = null
  lightboxTitle.value = ''
}

</script>

<template>
  <div class="page-section certifications-page">
    <PageTitle text="Professional Certifications" />
    <section class="certification-grid mt-6 mb-16 flex flex-wrap items-stretch justify-center gap-6">
      <CertificationCard
        v-for="certificate in professionalCertificates"
        v-reveal
        :key="certificate.image"
        v-bind="certificate"
        @view="openLightbox"
      />
    </section>
    <PageTitle text="Course Certificates" />
    <section class="certification-grid mt-6 flex flex-wrap items-stretch justify-center gap-6">
      <CertificationCard
        v-for="certificate in courseCertificates"
        v-reveal
        :key="certificate.image"
        v-bind="certificate"
        @view="openLightbox"
      />
    </section>
    <CertificationLightbox :image="lightboxImage" :title="lightboxTitle" @close="closeLightbox" />
  </div>
</template>

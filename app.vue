<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const { t } = useTranslation()

// SEO
useSeoMeta({
  title: 'Minasoft Technology - Healthcare Technology Solutions',
  ogTitle: 'Minasoft Technology - Healthcare Technology Solutions',
  description: 'Advanced medical imaging, PACS, and teleradiology solutions for healthcare providers',
  ogDescription: 'Advanced medical imaging, PACS, and teleradiology solutions for healthcare providers',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
})
</script>

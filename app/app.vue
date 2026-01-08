<script setup lang="ts">
const colorMode = useColorMode()
colorMode.preference = 'light'

useHead({
  titleTemplate: '%s - Minasoft Technology',
  meta: [
    { name: 'description', content: 'ISO 27001 & SPICE certified software company' }
  ],
  htmlAttrs: {
    class: 'light'
  }
})
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<template>
  <div class="section-padding">
    <div class="container-custom">
      <div class="mx-auto max-w-3xl">
        <h1 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
          {{ t('footer.privacy') }}
        </h1>

        <div class="prose prose-gray max-w-none">
          <p class="text-gray-600 mb-6">
            Last updated: December 2024
          </p>

          <h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">Information We Collect</h2>
          <p class="text-gray-600 mb-4">
            We collect information you provide directly to us, such as when you contact us, request a demo, or subscribe to our newsletter.
          </p>

          <h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
          <p class="text-gray-600 mb-4">
            We use the information we collect to provide, maintain, and improve our services, and to communicate with you about products, services, and events.
          </p>

          <h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">Data Security</h2>
          <p class="text-gray-600 mb-4">
            We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
          </p>

          <h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">Contact Us</h2>
          <p class="text-gray-600 mb-4">
            If you have any questions about this Privacy Policy, please contact us.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useTranslation()

useHead({
  title: 'Privacy Policy - Minasoft Technology',
})
</script>

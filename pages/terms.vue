<template>
  <div class="section-padding">
    <div class="container-custom">
      <div class="mx-auto max-w-3xl">
        <h1 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
          {{ t('footer.terms') }}
        </h1>

        <div class="prose prose-gray max-w-none">
          <p class="text-gray-600 mb-6">
            Last updated: December 2024
          </p>

          <h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">Acceptance of Terms</h2>
          <p class="text-gray-600 mb-4">
            By accessing and using our services, you accept and agree to be bound by these Terms of Service.
          </p>

          <h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">Use of Services</h2>
          <p class="text-gray-600 mb-4">
            You agree to use our services only for lawful purposes and in accordance with these terms.
          </p>

          <h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">Intellectual Property</h2>
          <p class="text-gray-600 mb-4">
            All content, features, and functionality of our services are owned by Minasoft Technology and are protected by international copyright, trademark, and other intellectual property laws.
          </p>

          <h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
          <p class="text-gray-600 mb-4">
            Minasoft Technology shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.
          </p>

          <h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">Contact Us</h2>
          <p class="text-gray-600 mb-4">
            If you have any questions about these Terms of Service, please contact us.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useTranslation()

useHead({
  title: 'Terms of Service - Minasoft Technology',
})
</script>

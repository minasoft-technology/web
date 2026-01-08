<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: () => t('products.pageTitle')
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero-gradient section-padding">
      <UContainer>
        <div class="mx-auto max-w-3xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">{{ t('products.title') }}</h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            {{ t('products.subtitle') }}
          </p>
        </div>
      </UContainer>
    </section>

    <!-- Products -->
    <section class="section-padding bg-white">
      <UContainer>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <!-- ZenPACS -->
          <NuxtLink to="/products/zenpacs" class="block">
            <UCard class="hover:shadow-xl transition-shadow h-full">
              <div class="flex items-start gap-4">
                <div class="flex items-center justify-center h-24 w-24 rounded-2xl bg-white border border-gray-100 shadow-lg shrink-0">
                  <img src="/zenpacs.svg" alt="ZenPACS" class="h-16 w-16 object-contain" />
                </div>
                <div class="flex-1">
                  <UBadge color="primary" variant="subtle" size="sm" class="mb-2">{{ t('home.products.zenpacs.badge') }}</UBadge>
                  <h3 class="text-2xl font-bold text-gray-900">{{ t('home.products.zenpacs.title') }}</h3>
                  <p class="text-primary-600 font-medium text-sm">{{ t('home.products.zenpacs.subtitle') }}</p>
                </div>
              </div>
              <p class="text-gray-600 mt-4 mb-6">
                {{ t('home.products.zenpacs.description') }}
              </p>
              <div class="flex flex-wrap gap-2 mb-4">
                <UBadge variant="subtle" color="gray">{{ t('home.products.zenpacs.tags.dicom') }}</UBadge>
                <UBadge variant="subtle" color="gray">{{ t('home.products.zenpacs.tags.hl7') }}</UBadge>
                <UBadge variant="subtle" color="gray">{{ t('home.products.zenpacs.tags.teleradiology') }}</UBadge>
                <UBadge variant="subtle" color="gray">{{ t('products.zenpacs.tags.multitenant') }}</UBadge>
              </div>
              <div class="flex items-center text-primary-600 font-medium">
                {{ t('home.products.learnMore') }}
                <UIcon name="i-lucide-arrow-right" class="ml-2" />
              </div>
            </UCard>
          </NuxtLink>

          <!-- Yerimi Tut -->
          <NuxtLink to="/products/yerimitut" class="block">
            <UCard class="hover:shadow-xl transition-shadow h-full">
              <div class="flex items-start gap-4">
                <div class="flex items-center justify-center h-24 w-24 rounded-2xl bg-white border border-gray-100 shadow-lg shrink-0">
                  <img src="/yerimitut-logo.png" alt="Yerimi Tut" class="h-16 w-16 object-contain rounded-xl" />
                </div>
                <div class="flex-1">
                  <UBadge color="warning" variant="subtle" size="sm" class="mb-2">{{ t('home.products.yerimitut.badge') }}</UBadge>
                  <h3 class="text-2xl font-bold text-gray-900">{{ t('home.products.yerimitut.title') }}</h3>
                  <p class="text-amber-600 font-medium text-sm">{{ t('home.products.yerimitut.subtitle') }}</p>
                </div>
              </div>
              <p class="text-gray-600 mt-4 mb-6">
                {{ t('home.products.yerimitut.description') }}
              </p>
              <div class="flex flex-wrap gap-2 mb-4">
                <UBadge variant="subtle" color="warning">{{ t('home.products.yerimitut.tags.discovery') }}</UBadge>
                <UBadge variant="subtle" color="warning">{{ t('home.products.yerimitut.tags.sms') }}</UBadge>
                <UBadge variant="subtle" color="warning">{{ t('home.products.yerimitut.tags.analytics') }}</UBadge>
                <UBadge variant="subtle" color="warning">{{ t('products.yerimitut.tags.mobileApps') }}</UBadge>
              </div>
              <div class="flex items-center text-amber-600 font-medium">
                {{ t('home.products.learnMore') }}
                <UIcon name="i-lucide-arrow-right" class="ml-2" />
              </div>
            </UCard>
          </NuxtLink>
        </div>
      </UContainer>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-primary-600">
      <UContainer>
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-3xl font-bold text-white mb-4">{{ t('products.cta.title') }}</h2>
          <p class="text-lg text-primary-100 mb-8">{{ t('products.cta.subtitle') }}</p>
          <UButton to="/contact" size="xl" class="bg-white hover:bg-gray-100 text-primary-600">
            {{ t('products.cta.button') }}
          </UButton>
        </div>
      </UContainer>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: () => t('home.pageTitle')
})

const capabilities = computed(() => [
  {
    icon: 'i-lucide-code',
    title: t('home.capabilities.custom.title'),
    description: t('home.capabilities.custom.description')
  },
  {
    icon: 'i-lucide-building-2',
    title: t('home.capabilities.enterprise.title'),
    description: t('home.capabilities.enterprise.description')
  },
  {
    icon: 'i-lucide-heart-pulse',
    title: t('home.capabilities.healthcare.title'),
    description: t('home.capabilities.healthcare.description')
  },
  {
    icon: 'i-lucide-message-square',
    title: t('home.capabilities.consulting.title'),
    description: t('home.capabilities.consulting.description')
  }
])

const stats = computed(() => [
  { label: t('home.stats.products'), value: t('home.stats.productsValue') },
  { label: t('home.stats.certified'), value: t('home.stats.certifiedValue') },
  { label: t('home.stats.spice'), value: t('home.stats.spiceValue') },
  { label: t('home.stats.support'), value: t('home.stats.supportValue') }
])
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient section-padding relative overflow-hidden">
      <div class="absolute top-20 left-10 w-72 h-72 bg-primary-200 opacity-30 rounded-full blur-3xl" />
      <div class="absolute bottom-10 right-10 w-96 h-96 bg-primary-300 opacity-20 rounded-full blur-3xl" />

      <UContainer class="relative">
        <div class="mx-auto max-w-3xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            {{ t('home.hero.title') }}
          </h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            {{ t('home.hero.subtitle') }}
          </p>
          <div class="mt-10 flex items-center justify-center gap-x-6">
            <UButton to="/products" size="xl" color="primary">
              {{ t('home.hero.exploreProducts') }}
            </UButton>
            <UButton to="/contact" size="xl" variant="outline">
              {{ t('home.hero.contactUs') }}
            </UButton>
          </div>

          <!-- Trust Indicators -->
          <div class="mt-16 flex flex-wrap items-center justify-center gap-8">
            <UBadge color="primary" variant="subtle" size="lg">
              <UIcon name="i-lucide-shield-check" class="mr-1" />
              {{ t('home.badges.iso') }}
            </UBadge>
            <UBadge color="success" variant="subtle" size="lg">
              <UIcon name="i-lucide-award" class="mr-1" />
              {{ t('home.badges.spice') }}
            </UBadge>
            <UBadge color="primary" variant="subtle" size="lg">
              <UIcon name="i-lucide-building" class="mr-1" />
              {{ t('home.badges.enterprise') }}
            </UBadge>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Stats Section -->
    <section class="py-16 bg-primary-600">
      <UContainer>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div v-for="stat in stats" :key="stat.label" class="text-center">
            <div class="text-3xl md:text-4xl font-bold text-white">{{ stat.value }}</div>
            <div class="text-sm text-primary-200 mt-1">{{ stat.label }}</div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Capabilities Section -->
    <section class="section-padding bg-gray-50">
      <UContainer>
        <div class="mx-auto max-w-2xl lg:text-center mb-12">
          <UBadge color="primary" variant="subtle" class="mb-4">{{ t('home.capabilities.badge') }}</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {{ t('home.capabilities.title') }}
          </h2>
          <p class="mt-4 text-lg text-gray-600">
            {{ t('home.capabilities.subtitle') }}
          </p>
        </div>

        <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <UCard v-for="cap in capabilities" :key="cap.title" class="hover:shadow-lg transition-shadow">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-primary-600 text-white mb-4">
              <UIcon :name="cap.icon" class="h-7 w-7" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ cap.title }}</h3>
            <p class="text-gray-600">{{ cap.description }}</p>
          </UCard>
        </div>
      </UContainer>
    </section>

    <!-- Products Section -->
    <section class="section-padding bg-white relative overflow-hidden">
      <div class="absolute -top-20 -right-20 w-80 h-80 bg-primary-50 rounded-full opacity-50" />

      <UContainer class="relative">
        <div class="mx-auto max-w-2xl lg:text-center mb-12">
          <UBadge color="primary" variant="subtle" class="mb-4">{{ t('home.products.badge') }}</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {{ t('home.products.title') }}
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <!-- ZenPACS Card -->
          <UCard class="hover:shadow-xl transition-shadow cursor-pointer" @click="navigateTo('/products')">
            <div class="flex items-start gap-4">
              <div class="flex items-center justify-center h-20 w-20 rounded-2xl bg-white border border-gray-100 shadow-lg shrink-0">
                <img src="/zenpacs.svg" alt="ZenPACS" class="h-14 w-14 object-contain" />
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
            <div class="flex flex-wrap gap-2">
              <UBadge variant="subtle" color="gray">{{ t('home.products.zenpacs.tags.dicom') }}</UBadge>
              <UBadge variant="subtle" color="gray">{{ t('home.products.zenpacs.tags.hl7') }}</UBadge>
              <UBadge variant="subtle" color="gray">{{ t('home.products.zenpacs.tags.teleradiology') }}</UBadge>
            </div>
          </UCard>

          <!-- Yerimi Tut Card -->
          <UCard class="hover:shadow-xl transition-shadow cursor-pointer border-amber-100" @click="navigateTo('/products')">
            <div class="flex items-start gap-4">
              <div class="flex items-center justify-center h-20 w-20 rounded-2xl bg-white border border-gray-100 shadow-lg shrink-0">
                <img src="/yerimitut-logo.png" alt="Yerimi Tut" class="h-14 w-14 object-contain rounded-xl" />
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
            <div class="flex flex-wrap gap-2">
              <UBadge variant="subtle" color="warning">{{ t('home.products.yerimitut.tags.discovery') }}</UBadge>
              <UBadge variant="subtle" color="warning">{{ t('home.products.yerimitut.tags.sms') }}</UBadge>
              <UBadge variant="subtle" color="warning">{{ t('home.products.yerimitut.tags.analytics') }}</UBadge>
            </div>
          </UCard>
        </div>
      </UContainer>
    </section>

    <!-- CTA Section -->
    <section class="section-padding bg-primary-600">
      <UContainer>
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {{ t('home.cta.title') }}
          </h2>
          <p class="mt-6 text-lg leading-8 text-primary-100">
            {{ t('home.cta.subtitle') }}
          </p>
          <div class="mt-10">
            <UButton to="/contact" size="xl" class="bg-white hover:bg-gray-100 text-primary-600">
              {{ t('home.cta.button') }}
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Certifications Section -->
    <section class="section-padding bg-white">
      <UContainer>
        <div class="mx-auto max-w-2xl lg:text-center mb-12">
          <UBadge color="primary" variant="subtle" class="mb-4">{{ t('home.certifications.badge') }}</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {{ t('home.certifications.title') }}
          </h2>
          <p class="mt-4 text-lg text-gray-600">
            {{ t('home.certifications.subtitle') }}
          </p>
        </div>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          <UCard class="text-center hover:shadow-xl">
            <div class="mx-auto mb-6 w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center">
              <UIcon name="i-lucide-shield-check" class="h-10 w-10 text-primary-600" />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ t('home.certifications.iso.title') }}</h3>
            <p class="text-sm text-primary-600 font-medium mb-2">{{ t('home.certifications.iso.subtitle') }}</p>
            <p class="text-gray-600 text-sm">
              {{ t('home.certifications.iso.description') }}
            </p>
          </UCard>

          <UCard class="text-center hover:shadow-xl">
            <div class="mx-auto mb-6 w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
              <UIcon name="i-lucide-award" class="h-10 w-10 text-emerald-600" />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ t('home.certifications.spice.title') }}</h3>
            <p class="text-sm text-emerald-600 font-medium mb-2">{{ t('home.certifications.spice.subtitle') }}</p>
            <p class="text-gray-600 text-sm">
              {{ t('home.certifications.spice.description') }}
            </p>
          </UCard>
        </div>
      </UContainer>
    </section>
  </div>
</template>

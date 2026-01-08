<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: () => t('about.pageTitle')
})

const values = computed(() => [
  { icon: 'i-lucide-badge-check', title: t('about.values.quality.title'), description: t('about.values.quality.description') },
  { icon: 'i-lucide-shield', title: t('about.values.security.title'), description: t('about.values.security.description') },
  { icon: 'i-lucide-zap', title: t('about.values.innovation.title'), description: t('about.values.innovation.description') },
  { icon: 'i-lucide-users', title: t('about.values.partnership.title'), description: t('about.values.partnership.description') }
])
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero-gradient section-padding">
      <UContainer>
        <div class="mx-auto max-w-3xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">{{ t('about.title') }}</h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            {{ t('about.subtitle') }}
          </p>
        </div>
      </UContainer>
    </section>

    <!-- Mission -->
    <section class="section-padding bg-white">
      <UContainer>
        <div class="max-w-3xl mx-auto text-center">
          <UBadge color="primary" variant="subtle" class="mb-4">{{ t('about.mission.badge') }}</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{{ t('about.mission.title') }}</h2>
          <p class="mt-6 text-lg text-gray-600">
            {{ t('about.mission.description') }}
          </p>
        </div>
      </UContainer>
    </section>

    <!-- Values -->
    <section class="section-padding bg-gray-50">
      <UContainer>
        <div class="mx-auto max-w-2xl lg:text-center mb-12">
          <UBadge color="primary" variant="subtle" class="mb-4">{{ t('about.values.badge') }}</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{{ t('about.values.title') }}</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <UCard v-for="value in values" :key="value.title" class="text-center">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-primary-600 text-white mx-auto mb-4">
              <UIcon :name="value.icon" class="h-7 w-7" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ value.title }}</h3>
            <p class="text-gray-600">{{ value.description }}</p>
          </UCard>
        </div>
      </UContainer>
    </section>

    <!-- Certifications -->
    <section class="section-padding bg-white">
      <UContainer>
        <div class="mx-auto max-w-2xl lg:text-center mb-12">
          <UBadge color="primary" variant="subtle" class="mb-4">{{ t('home.certifications.badge') }}</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{{ t('home.certifications.title') }}</h2>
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

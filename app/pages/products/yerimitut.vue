<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: () => t('yerimitut.pageTitle')
})

const mainFeatures = computed(() => [
  {
    icon: 'i-lucide-search',
    title: t('yerimitut.features.discovery.title'),
    description: t('yerimitut.features.discovery.description')
  },
  {
    icon: 'i-lucide-calendar-check',
    title: t('yerimitut.features.booking.title'),
    description: t('yerimitut.features.booking.description')
  },
  {
    icon: 'i-lucide-message-square',
    title: t('yerimitut.features.sms.title'),
    description: t('yerimitut.features.sms.description')
  }
])

const features = computed(() => [
  {
    category: t('yerimitut.business.category'),
    icon: 'i-lucide-building',
    items: [
      { icon: 'i-lucide-storefront', title: t('yerimitut.business.profile.title'), description: t('yerimitut.business.profile.description') },
      { icon: 'i-lucide-calendar', title: t('yerimitut.business.calendar.title'), description: t('yerimitut.business.calendar.description') },
      { icon: 'i-lucide-users', title: t('yerimitut.business.database.title'), description: t('yerimitut.business.database.description') },
      { icon: 'i-lucide-chart-bar', title: t('yerimitut.business.analytics.title'), description: t('yerimitut.business.analytics.description') }
    ]
  },
  {
    category: t('yerimitut.customer.category'),
    icon: 'i-lucide-user',
    items: [
      { icon: 'i-lucide-compass', title: t('yerimitut.customer.discover.title'), description: t('yerimitut.customer.discover.description') },
      { icon: 'i-lucide-clock', title: t('yerimitut.customer.booking247.title'), description: t('yerimitut.customer.booking247.description') },
      { icon: 'i-lucide-bell', title: t('yerimitut.customer.reminders.title'), description: t('yerimitut.customer.reminders.description') },
      { icon: 'i-lucide-star', title: t('yerimitut.customer.reviews.title'), description: t('yerimitut.customer.reviews.description') }
    ]
  },
  {
    category: t('yerimitut.platform.category'),
    icon: 'i-lucide-settings',
    items: [
      { icon: 'i-lucide-smartphone', title: t('yerimitut.platform.mobile.title'), description: t('yerimitut.platform.mobile.description') },
      { icon: 'i-lucide-globe', title: t('yerimitut.platform.language.title'), description: t('yerimitut.platform.language.description') },
      { icon: 'i-lucide-credit-card', title: t('yerimitut.platform.payment.title'), description: t('yerimitut.platform.payment.description') },
      { icon: 'i-lucide-shield', title: t('yerimitut.platform.security.title'), description: t('yerimitut.platform.security.description') }
    ]
  }
])

const industries = computed(() => [
  { name: t('yerimitut.industries.hairSalons'), icon: 'i-lucide-scissors' },
  { name: t('yerimitut.industries.barberShops'), icon: 'i-lucide-user' },
  { name: t('yerimitut.industries.beautyCenters'), icon: 'i-lucide-sparkles' },
  { name: t('yerimitut.industries.spas'), icon: 'i-lucide-flower-2' },
  { name: t('yerimitut.industries.clinics'), icon: 'i-lucide-stethoscope' },
  { name: t('yerimitut.industries.fitness'), icon: 'i-lucide-dumbbell' },
  { name: t('yerimitut.industries.petGroomers'), icon: 'i-lucide-dog' },
  { name: t('yerimitut.industries.autoServices'), icon: 'i-lucide-car' }
])
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-amber-50 via-white to-orange-50 section-padding">
      <UContainer>
        <div class="text-center max-w-4xl mx-auto">
          <div class="flex justify-center mb-6">
            <img src="/yerimitut-logo.png" alt="Yerimi Tut" class="h-20 w-auto rounded-2xl" />
          </div>
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">
            {{ t('yerimitut.title') }}
          </h1>
          <p class="text-xl text-amber-600 font-medium mb-4">{{ t('yerimitut.subtitle') }}</p>
          <p class="text-lg text-gray-600 mb-8">
            {{ t('yerimitut.description') }}
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton to="/contact" size="xl" class="bg-amber-500 hover:bg-amber-600 text-white">
              {{ t('yerimitut.startTrial') }}
            </UButton>
            <UButton href="https://www.yerimitut.com.tr" target="_blank" size="xl" variant="outline" class="border-amber-500 text-amber-600 hover:bg-amber-50">
              <UIcon name="i-lucide-external-link" class="mr-2" />
              {{ t('yerimitut.visitWebsite') }}
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Main Features -->
    <section class="section-padding bg-amber-500">
      <UContainer>
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-white mb-4">{{ t('yerimitut.features.title') }}</h2>
          <p class="text-lg text-amber-100">{{ t('yerimitut.features.subtitle') }}</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <UCard v-for="feature in mainFeatures" :key="feature.title">
            <div class="text-center p-4">
              <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-100 mb-4">
                <UIcon :name="feature.icon" class="text-2xl text-amber-600" />
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ feature.title }}</h3>
              <p class="text-gray-600 text-sm">{{ feature.description }}</p>
            </div>
          </UCard>
        </div>
      </UContainer>
    </section>

    <!-- Industries -->
    <section class="section-padding bg-white">
      <UContainer>
        <div class="text-center mb-12">
          <UBadge color="warning" variant="subtle" class="mb-4">{{ t('yerimitut.industries.badge') }}</UBadge>
          <h2 class="text-3xl font-bold text-gray-900">{{ t('yerimitut.industries.title') }}</h2>
          <p class="mt-4 text-lg text-gray-600">{{ t('yerimitut.industries.subtitle') }}</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div v-for="industry in industries" :key="industry.name" class="text-center p-6 bg-gray-50 rounded-xl hover:bg-amber-50 transition-colors">
            <UIcon :name="industry.icon" class="text-3xl text-amber-600 mb-3" />
            <p class="font-medium text-gray-900">{{ industry.name }}</p>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Detailed Features -->
    <section class="section-padding bg-gray-50">
      <UContainer>
        <div class="text-center mb-12">
          <UBadge color="warning" variant="subtle" class="mb-4">{{ t('yerimitut.allFeatures.badge') }}</UBadge>
          <h2 class="text-3xl font-bold text-gray-900">{{ t('yerimitut.allFeatures.title') }}</h2>
          <p class="mt-4 text-lg text-gray-600">{{ t('yerimitut.allFeatures.subtitle') }}</p>
        </div>

        <div class="space-y-12">
          <div v-for="category in features" :key="category.category">
            <div class="flex items-center gap-3 mb-6">
              <UIcon :name="category.icon" class="text-2xl text-amber-600" />
              <h3 class="text-xl font-bold text-gray-900">{{ category.category }}</h3>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div v-for="item in category.items" :key="item.title" class="bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                <UIcon :name="item.icon" class="text-xl text-amber-600 mb-3" />
                <h4 class="font-semibold text-gray-900 mb-1">{{ item.title }}</h4>
                <p class="text-sm text-gray-600">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-amber-500">
      <UContainer>
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-3xl font-bold text-white mb-4">{{ t('yerimitut.cta.title') }}</h2>
          <p class="text-lg text-amber-100 mb-8">{{ t('yerimitut.cta.subtitle') }}</p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton to="/contact" size="xl" class="bg-white hover:bg-gray-100 text-amber-600">
              {{ t('yerimitut.cta.startTrial') }}
            </UButton>
            <UButton to="/contact" size="xl" variant="outline" class="border-white text-white hover:bg-amber-600">
              {{ t('yerimitut.cta.contactSales') }}
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>

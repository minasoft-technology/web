<template>
  <div>
    <!-- Hero -->
    <section class="bg-primary-600 section-padding">
      <div class="container-custom">
        <div class="max-w-3xl">
          <h1 class="text-4xl font-bold text-white sm:text-5xl mb-4">{{ t('about.title') }}</h1>
          <p class="text-lg text-primary-100">{{ t('about.intro') }}</p>
        </div>
      </div>
    </section>

    <!-- Certifications -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-gray-900 mb-12 text-center">{{ t('about.certifications.title') }}</h2>
        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          <!-- ISO 27001 -->
          <div class="card text-center hover:shadow-xl transition-shadow">
            <div class="relative mx-auto mb-6 w-32 h-32">
              <!-- Outer ring -->
              <div class="absolute inset-0 rounded-full border-4 border-primary-600"></div>
              <!-- Inner ring with gradient -->
              <div class="absolute inset-2 rounded-full border-2 border-primary-400 bg-gradient-to-br from-primary-50 to-primary-100"></div>
              <!-- Content -->
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <svg class="h-12 w-12 text-primary-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <span class="text-xs font-bold text-primary-700 mt-1">CERTIFIED</span>
              </div>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-2">{{ t('about.certifications.iso27001.name') }}</h3>
            <p class="text-sm text-primary-600 font-medium mb-3">Information Security Management</p>
            <p class="text-gray-600">{{ t('about.certifications.iso27001.description') }}</p>
          </div>

          <!-- SPICE -->
          <div class="card text-center hover:shadow-xl transition-shadow">
            <div class="relative mx-auto mb-6 w-32 h-32">
              <!-- Outer ring -->
              <div class="absolute inset-0 rounded-full border-4 border-emerald-600"></div>
              <!-- Inner ring with gradient -->
              <div class="absolute inset-2 rounded-full border-2 border-emerald-400 bg-gradient-to-br from-emerald-50 to-emerald-100"></div>
              <!-- Content -->
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <svg class="h-12 w-12 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
                <span class="text-xs font-bold text-emerald-700 mt-1">CERTIFIED</span>
              </div>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-2">{{ t('about.certifications.spice.name') }}</h3>
            <p class="text-sm text-emerald-600 font-medium mb-3">Software Process Excellence</p>
            <p class="text-gray-600">{{ t('about.certifications.spice.description') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom max-w-4xl">
        <div class="text-center">
          <h2 class="text-3xl font-bold text-gray-900 mb-6">{{ t('about.mission.title') }}</h2>
          <p class="text-lg text-gray-700">{{ t('about.mission.description') }}</p>
        </div>
      </div>
    </section>

    <!-- Expertise Areas -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-gray-900 mb-12 text-center">{{ t('about.expertise.title') }}</h2>
        <div class="grid grid-cols-1 gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          <!-- Healthcare -->
          <div class="card">
            <div class="flex items-center justify-center h-12 w-12 rounded-md bg-primary-600 text-white mb-4">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ t('about.expertise.healthcare.name') }}</h3>
            <p class="text-gray-600">{{ t('about.expertise.healthcare.description') }}</p>
          </div>

          <!-- Enterprise -->
          <div class="card">
            <div class="flex items-center justify-center h-12 w-12 rounded-md bg-primary-600 text-white mb-4">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ t('about.expertise.enterprise.name') }}</h3>
            <p class="text-gray-600">{{ t('about.expertise.enterprise.description') }}</p>
          </div>

          <!-- Security -->
          <div class="card">
            <div class="flex items-center justify-center h-12 w-12 rounded-md bg-primary-600 text-white mb-4">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ t('about.expertise.security.name') }}</h3>
            <p class="text-gray-600">{{ t('about.expertise.security.description') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-gray-900 mb-12 text-center">{{ t('about.values.title') }}</h2>
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          <div class="card text-center">
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ t('about.values.quality') }}</h3>
            <p class="text-gray-600 text-sm">{{ t('about.values.qualityDesc') }}</p>
          </div>
          <div class="card text-center">
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ t('about.values.security') }}</h3>
            <p class="text-gray-600 text-sm">{{ t('about.values.securityDesc') }}</p>
          </div>
          <div class="card text-center">
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ t('about.values.innovation') }}</h3>
            <p class="text-gray-600 text-sm">{{ t('about.values.innovationDesc') }}</p>
          </div>
          <div class="card text-center">
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ t('about.values.partnership') }}</h3>
            <p class="text-gray-600 text-sm">{{ t('about.values.partnershipDesc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Technology Stack -->
    <section class="section-padding bg-white">
      <div class="container-custom max-w-4xl">
        <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">{{ t('about.technology.title') }}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="flex items-start space-x-3 p-4 rounded-lg bg-gray-50">
            <svg class="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-gray-700 font-medium">{{ t('about.technology.backend') }}</p>
          </div>
          <div class="flex items-start space-x-3 p-4 rounded-lg bg-gray-50">
            <svg class="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-gray-700 font-medium">{{ t('about.technology.frontend') }}</p>
          </div>
          <div class="flex items-start space-x-3 p-4 rounded-lg bg-gray-50">
            <svg class="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-gray-700 font-medium">{{ t('about.technology.storage') }}</p>
          </div>
          <div class="flex items-start space-x-3 p-4 rounded-lg bg-gray-50">
            <svg class="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-gray-700 font-medium">{{ t('about.technology.infrastructure') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-primary-600">
      <div class="container-custom">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {{ t('contact.cta') }}
          </h2>
          <p class="mt-6 text-lg leading-8 text-primary-100">
            {{ t('contact.description') }}
          </p>
          <div class="mt-10">
            <NuxtLink to="/contact" class="btn-secondary">
              {{ t('nav.contact') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useTranslation()

useHead({
  title: 'About Us - Minasoft Technology | ISO 27001 & SPICE Certified',
  meta: [
    {
      name: 'description',
      content: 'ISO 27001 and SPICE certified software company specializing in healthcare technology, enterprise solutions, and custom development.',
    },
  ],
})
</script>

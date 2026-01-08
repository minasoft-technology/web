<template>
  <div>
    <!-- Hero -->
    <section class="bg-gradient-to-br from-primary-600 to-primary-800 section-padding relative overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute top-0 left-0 w-full h-full">
        <div class="absolute top-20 right-20 w-64 h-64 bg-white/5 rounded-full blur-2xl"></div>
        <div class="absolute bottom-10 left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
      </div>

      <div class="container-custom relative">
        <div class="flex flex-col lg:flex-row items-center gap-12">
          <div class="flex-1">
            <span class="inline-block px-3 py-1 text-xs font-semibold bg-primary-500 text-white rounded-full mb-4">
              {{ t('products.categories.healthcare') }}
            </span>
            <h1 class="text-4xl font-bold text-white sm:text-5xl mb-4">{{ t('products.zenpacs.name') }}</h1>
            <p class="text-xl text-primary-100 mb-2">{{ t('products.zenpacs.tagline') }}</p>
            <p class="text-lg text-primary-200">{{ t('products.zenpacs.longDescription') }}</p>
            <div class="mt-8 flex flex-wrap gap-4">
              <NuxtLink to="/contact" class="btn-secondary">
                {{ t('contact.cta') }}
              </NuxtLink>
            </div>
          </div>
          <div class="flex-shrink-0 lg:w-5/12">
            <!-- Logo container with gradient blend -->
            <div class="relative">
              <div class="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl"></div>
              <div class="bg-white/95 backdrop-blur rounded-3xl p-8 shadow-2xl">
                <img src="/zenviewer-dark.png" alt="ZenPACS Medical Imaging" class="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Features -->
    <section class="section-padding bg-white">
      <div class="container-custom max-w-5xl">
        <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">{{ t('products.zenpacs.features.title') }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="(feature, index) in features" :key="index" class="flex items-start space-x-3 p-4 rounded-lg bg-gray-50">
            <svg class="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-gray-700 font-medium">{{ feature }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Platform Components -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom max-w-5xl">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">{{ t('products.zenpacs.components.title') }}</h2>
          <p class="text-lg text-gray-600">Complete ecosystem of integrated components</p>
        </div>

        <div class="space-y-8">
          <!-- EdgeServer -->
          <div class="card">
            <div class="md:flex md:items-start md:space-x-6">
              <div class="flex items-center justify-center h-16 w-16 rounded-lg bg-primary-600 text-white mb-4 md:mb-0 flex-shrink-0">
                <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 mb-1">{{ t('products.zenpacs.components.edgeserver.name') }}</h3>
                <p class="text-primary-600 font-medium text-sm mb-2">{{ t('products.zenpacs.components.edgeserver.tagline') }}</p>
                <p class="text-gray-600">{{ t('products.zenpacs.components.edgeserver.description') }}</p>
              </div>
            </div>
          </div>

          <!-- ZenViewer -->
          <div class="card">
            <div class="md:flex md:items-start md:space-x-6">
              <div class="flex items-center justify-center h-16 w-16 rounded-lg bg-primary-600 text-white mb-4 md:mb-0 flex-shrink-0">
                <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 mb-1">{{ t('products.zenpacs.components.viewer.name') }}</h3>
                <p class="text-primary-600 font-medium text-sm mb-2">{{ t('products.zenpacs.components.viewer.tagline') }}</p>
                <p class="text-gray-600">{{ t('products.zenpacs.components.viewer.description') }}</p>
              </div>
            </div>
          </div>

          <!-- GoHappy -->
          <div class="card">
            <div class="md:flex md:items-start md:space-x-6">
              <div class="flex items-center justify-center h-16 w-16 rounded-lg bg-primary-600 text-white mb-4 md:mb-0 flex-shrink-0">
                <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 mb-1">{{ t('products.zenpacs.components.gohappy.name') }}</h3>
                <p class="text-primary-600 font-medium text-sm mb-2">{{ t('products.zenpacs.components.gohappy.tagline') }}</p>
                <p class="text-gray-600">{{ t('products.zenpacs.components.gohappy.description') }}</p>
              </div>
            </div>
          </div>

          <!-- GordionHub API -->
          <div class="card">
            <div class="md:flex md:items-start md:space-x-6">
              <div class="flex items-center justify-center h-16 w-16 rounded-lg bg-primary-600 text-white mb-4 md:mb-0 flex-shrink-0">
                <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 mb-1">{{ t('products.zenpacs.components.api.name') }}</h3>
                <p class="text-primary-600 font-medium text-sm mb-2">{{ t('products.zenpacs.components.api.tagline') }}</p>
                <p class="text-gray-600">{{ t('products.zenpacs.components.api.description') }}</p>
              </div>
            </div>
          </div>

          <!-- GordionWeb -->
          <div class="card">
            <div class="md:flex md:items-start md:space-x-6">
              <div class="flex items-center justify-center h-16 w-16 rounded-lg bg-primary-600 text-white mb-4 md:mb-0 flex-shrink-0">
                <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 mb-1">{{ t('products.zenpacs.components.web.name') }}</h3>
                <p class="text-primary-600 font-medium text-sm mb-2">{{ t('products.zenpacs.components.web.tagline') }}</p>
                <p class="text-gray-600">{{ t('products.zenpacs.components.web.description') }}</p>
              </div>
            </div>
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

const features = [
  'DICOM Study Management & Routing',
  'HL7 Order Integration (ORM/ORU)',
  'Patient Case Management',
  'Medical Reporting Workflow',
  'Multi-tenant Hospital Management',
  'Real-time Statistics & Analytics',
  'Secure Messaging & Communication',
  'Background Job Processing',
  'Cloud & On-premise Deployment'
]

useHead({
  title: 'ZenPACS - Complete Medical Imaging Platform | Minasoft Technology',
  meta: [
    {
      name: 'description',
      content: 'Enterprise-grade medical imaging platform with DICOM/HL7 integration, teleradiology workflow, and multi-tenant hospital management.',
    },
  ],
})
</script>

<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: () => t('zenpacs.pageTitle')
})

const mainFeatures = computed(() => [
  {
    icon: 'i-lucide-brain',
    title: t('zenpacs.features.ai.title'),
    description: t('zenpacs.features.ai.description')
  },
  {
    icon: 'i-lucide-server',
    title: t('zenpacs.features.pacs.title'),
    description: t('zenpacs.features.pacs.description')
  },
  {
    icon: 'i-lucide-network',
    title: t('zenpacs.features.hl7.title'),
    description: t('zenpacs.features.hl7.description')
  }
])

const features = computed(() => [
  {
    category: t('zenpacs.imaging.category'),
    icon: 'i-lucide-image',
    items: [
      { icon: 'i-lucide-database', title: t('zenpacs.imaging.storage.title'), description: t('zenpacs.imaging.storage.description') },
      { icon: 'i-lucide-monitor', title: t('zenpacs.imaging.viewer.title'), description: t('zenpacs.imaging.viewer.description') },
      { icon: 'i-lucide-hard-drive', title: t('zenpacs.imaging.minio.title'), description: t('zenpacs.imaging.minio.description') },
      { icon: 'i-lucide-layers', title: t('zenpacs.imaging.grouping.title'), description: t('zenpacs.imaging.grouping.description') }
    ]
  },
  {
    category: t('zenpacs.reporting.category'),
    icon: 'i-lucide-file-text',
    items: [
      { icon: 'i-lucide-mic', title: t('zenpacs.reporting.voice.title'), description: t('zenpacs.reporting.voice.description') },
      { icon: 'i-lucide-file-check', title: t('zenpacs.reporting.templates.title'), description: t('zenpacs.reporting.templates.description') },
      { icon: 'i-lucide-workflow', title: t('zenpacs.reporting.workflow.title'), description: t('zenpacs.reporting.workflow.description') }
    ]
  },
  {
    category: t('zenpacs.management.category'),
    icon: 'i-lucide-chart-bar',
    items: [
      { icon: 'i-lucide-calendar-check', title: t('zenpacs.management.schedule.title'), description: t('zenpacs.management.schedule.description') },
      { icon: 'i-lucide-calculator', title: t('zenpacs.management.financial.title'), description: t('zenpacs.management.financial.description') },
      { icon: 'i-lucide-chart-line', title: t('zenpacs.management.analytics.title'), description: t('zenpacs.management.analytics.description') }
    ]
  },
  {
    category: t('zenpacs.security.category'),
    icon: 'i-lucide-shield',
    items: [
      { icon: 'i-lucide-lock', title: t('zenpacs.security.encryption.title'), description: t('zenpacs.security.encryption.description') },
      { icon: 'i-lucide-user-check', title: t('zenpacs.security.authorization.title'), description: t('zenpacs.security.authorization.description') },
      { icon: 'i-lucide-file-lock', title: t('zenpacs.security.compliance.title'), description: t('zenpacs.security.compliance.description') }
    ]
  }
])

const stats = computed(() => [
  { label: t('zenpacs.stats.hospitals'), value: t('zenpacs.stats.hospitalsValue'), icon: 'i-lucide-building-2' },
  { label: t('zenpacs.stats.reports'), value: t('zenpacs.stats.reportsValue'), icon: 'i-lucide-file-text' },
  { label: t('zenpacs.stats.users'), value: t('zenpacs.stats.usersValue'), icon: 'i-lucide-user-check' },
  { label: t('zenpacs.stats.uptime'), value: t('zenpacs.stats.uptimeValue'), icon: 'i-lucide-activity' }
])

const technologies = computed(() => [
  { icon: 'i-simple-icons-go', name: t('zenpacs.technology.go') },
  { icon: 'i-simple-icons-flutter', name: t('zenpacs.technology.flutter') },
  { icon: 'i-simple-icons-vuedotjs', name: t('zenpacs.technology.vue') },
  { icon: 'i-simple-icons-postgresql', name: t('zenpacs.technology.postgresql') },
  { icon: 'i-simple-icons-couchbase', name: t('zenpacs.technology.couchdb') },
  { icon: 'i-simple-icons-docker', name: t('zenpacs.technology.docker') },
  { icon: 'i-simple-icons-kubernetes', name: t('zenpacs.technology.kubernetes') }
])
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-50 via-white to-cyan-50 section-padding">
      <UContainer>
        <div class="text-center max-w-4xl mx-auto">
          <div class="flex justify-center mb-6">
            <img src="/zenpacs.svg" alt="ZenPACS" class="h-20 w-auto" />
          </div>
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">
            {{ t('zenpacs.title') }}
          </h1>
          <p class="text-xl text-cyan-600 font-medium mb-4">{{ t('zenpacs.subtitle') }}</p>
          <p class="text-lg text-gray-600 mb-8">
            {{ t('zenpacs.description') }}
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton to="/contact" size="xl" class="bg-cyan-600 hover:bg-cyan-700 text-white">
              {{ t('zenpacs.requestDemo') }}
            </UButton>
            <UButton href="https://www.zenpacs.com.tr" target="_blank" size="xl" variant="outline" class="border-cyan-600 text-cyan-600 hover:bg-cyan-50">
              <UIcon name="i-lucide-external-link" class="mr-2" />
              {{ t('zenpacs.visitWebsite') }}
            </UButton>
          </div>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div v-for="stat in stats" :key="stat.label" class="text-center">
            <UIcon :name="stat.icon" class="text-3xl text-cyan-600 mb-2" />
            <div class="text-2xl font-bold text-gray-900">{{ stat.value }}</div>
            <div class="text-sm text-gray-600">{{ stat.label }}</div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Main Features -->
    <section class="section-padding bg-gradient-to-r from-cyan-600 to-teal-600">
      <UContainer>
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-white mb-4">{{ t('zenpacs.features.title') }}</h2>
          <p class="text-lg text-cyan-100">{{ t('zenpacs.features.subtitle') }}</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <UCard v-for="feature in mainFeatures" :key="feature.title">
            <div class="text-center p-4">
              <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cyan-100 mb-4">
                <UIcon :name="feature.icon" class="text-2xl text-cyan-600" />
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ feature.title }}</h3>
              <p class="text-gray-600 text-sm">{{ feature.description }}</p>
            </div>
          </UCard>
        </div>
      </UContainer>
    </section>

    <!-- Detailed Features -->
    <section class="section-padding bg-gray-50">
      <UContainer>
        <div class="text-center mb-12">
          <UBadge color="cyan" variant="subtle" class="mb-4">{{ t('zenpacs.complete.badge') }}</UBadge>
          <h2 class="text-3xl font-bold text-gray-900">{{ t('zenpacs.complete.title') }}</h2>
          <p class="mt-4 text-lg text-gray-600">{{ t('zenpacs.complete.subtitle') }}</p>
        </div>

        <div class="space-y-12">
          <div v-for="category in features" :key="category.category">
            <div class="flex items-center gap-3 mb-6">
              <UIcon :name="category.icon" class="text-2xl text-cyan-600" />
              <h3 class="text-xl font-bold text-gray-900">{{ category.category }}</h3>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div v-for="item in category.items" :key="item.title" class="bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                <UIcon :name="item.icon" class="text-xl text-cyan-600 mb-3" />
                <h4 class="font-semibold text-gray-900 mb-1">{{ item.title }}</h4>
                <p class="text-sm text-gray-600">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Technology Stack -->
    <section class="section-padding bg-white">
      <UContainer>
        <div class="text-center mb-12">
          <UBadge color="cyan" variant="subtle" class="mb-4">{{ t('zenpacs.technology.badge') }}</UBadge>
          <h2 class="text-3xl font-bold text-gray-900">{{ t('zenpacs.technology.title') }}</h2>
        </div>
        <div class="flex flex-wrap justify-center gap-8">
          <div v-for="tech in technologies" :key="tech.name" class="text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-xl flex items-center justify-center mb-2">
              <UIcon :name="tech.icon" class="text-2xl text-cyan-700" />
            </div>
            <span class="text-sm text-gray-600">{{ tech.name }}</span>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-gradient-to-r from-cyan-600 to-teal-600">
      <UContainer>
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-3xl font-bold text-white mb-4">{{ t('zenpacs.cta.title') }}</h2>
          <p class="text-lg text-cyan-100 mb-8">{{ t('zenpacs.cta.subtitle') }}</p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton to="/contact" size="xl" class="bg-white hover:bg-gray-100 text-cyan-600">
              {{ t('zenpacs.cta.requestDemo') }}
            </UButton>
            <UButton to="/contact" size="xl" variant="outline" class="border-white text-white hover:bg-cyan-700">
              {{ t('zenpacs.cta.getQuote') }}
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>

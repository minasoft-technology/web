<script setup lang="ts">
useHead({
  title: 'ZenPACS - Medical Imaging Platform'
})

const mainFeatures = [
  {
    icon: 'i-lucide-brain',
    title: 'AI-Powered Analysis',
    description: 'Advanced deep learning models for automatic stroke detection, hemorrhage analysis and ASPECT scoring in CT and MRI images.'
  },
  {
    icon: 'i-lucide-server',
    title: 'PACS Integration',
    description: 'CloudNativePG supported, high-performance and scalable DICOM archiving and communication system.'
  },
  {
    icon: 'i-lucide-network',
    title: 'HL7/FHIR Integration',
    description: 'Seamless integration with hospital information systems. Automatic order reception and report delivery.'
  }
]

const features = [
  {
    category: 'Imaging & Archiving',
    icon: 'i-lucide-image',
    items: [
      { icon: 'i-lucide-database', title: 'DICOM Storage', description: 'Unlimited DICOM image storage and fast access' },
      { icon: 'i-lucide-monitor', title: 'Desktop Viewer', description: 'Fully integrated DICOM viewer with order-anamnesis display and audio recording' },
      { icon: 'i-lucide-hard-drive', title: 'MinIO Object Storage', description: 'S3 compatible, scalable image storage infrastructure' },
      { icon: 'i-lucide-layers', title: 'Patient-Based Grouping', description: 'Patient-based grouping and consolidation of studies' }
    ]
  },
  {
    category: 'Reporting & Workflow',
    icon: 'i-lucide-file-text',
    items: [
      { icon: 'i-lucide-mic', title: 'Voice Recording', description: 'Integrated voice recording and transcription for radiology reports' },
      { icon: 'i-lucide-file-check', title: 'Template Management', description: 'Customizable report templates and auto-fill' },
      { icon: 'i-lucide-workflow', title: 'Smart Workflow', description: 'Prioritization, automatic assignment and status tracking' }
    ]
  },
  {
    category: 'Management & Analytics',
    icon: 'i-lucide-chart-bar',
    items: [
      { icon: 'i-lucide-calendar-check', title: 'Schedule Management', description: 'Radiologist and reporter shift planning and notifications' },
      { icon: 'i-lucide-calculator', title: 'Financial Management', description: 'Fee calculation, billing and payment tracking' },
      { icon: 'i-lucide-chart-line', title: 'Advanced Analytics', description: 'Performance metrics, statistics and reports' }
    ]
  },
  {
    category: 'Security & Compliance',
    icon: 'i-lucide-shield',
    items: [
      { icon: 'i-lucide-lock', title: 'End-to-End Encryption', description: 'Secure data transmission with TLS/SSL' },
      { icon: 'i-lucide-user-check', title: 'Role-Based Authorization', description: 'Detailed user and permission management' },
      { icon: 'i-lucide-file-lock', title: 'KVKK/HIPAA Compliant', description: 'Compliance with international data security standards' }
    ]
  }
]

const stats = [
  { label: 'Active Hospitals', value: '50+', icon: 'i-lucide-building-2' },
  { label: 'Monthly Reports', value: '100K+', icon: 'i-lucide-file-text' },
  { label: 'Users', value: '200+', icon: 'i-lucide-user-check' },
  { label: 'Uptime', value: '99.9%', icon: 'i-lucide-activity' }
]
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
            ZenPACS
          </h1>
          <p class="text-xl text-cyan-600 font-medium mb-4">Complete Medical Imaging Platform</p>
          <p class="text-lg text-gray-600 mb-8">
            AI-powered image analysis, DICOM/PACS integration and secure cloud infrastructure to transform your radiology department.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton to="/contact" size="xl" class="bg-cyan-600 hover:bg-cyan-700 text-white">
              Request Demo
            </UButton>
            <UButton href="https://www.zenpacs.com.tr" target="_blank" size="xl" variant="outline" class="border-cyan-600 text-cyan-600 hover:bg-cyan-50">
              <UIcon name="i-lucide-external-link" class="mr-2" />
              www.zenpacs.com.tr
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
          <h2 class="text-3xl font-bold text-white mb-4">Key Features</h2>
          <p class="text-lg text-cyan-100">Modern technologies and innovative approaches to optimize radiology workflows</p>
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
          <UBadge color="cyan" variant="subtle" class="mb-4">Comprehensive Solution</UBadge>
          <h2 class="text-3xl font-bold text-gray-900">Complete Feature Set</h2>
          <p class="mt-4 text-lg text-gray-600">Integrated solutions for all your radiology department needs</p>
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
          <UBadge color="cyan" variant="subtle" class="mb-4">Technology</UBadge>
          <h2 class="text-3xl font-bold text-gray-900">Built with Modern Stack</h2>
        </div>
        <div class="flex flex-wrap justify-center gap-8">
          <div class="text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-xl flex items-center justify-center mb-2">
              <UIcon name="i-simple-icons-go" class="text-2xl text-cyan-700" />
            </div>
            <span class="text-sm text-gray-600">Go</span>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-xl flex items-center justify-center mb-2">
              <UIcon name="i-simple-icons-flutter" class="text-2xl text-cyan-700" />
            </div>
            <span class="text-sm text-gray-600">Flutter</span>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-xl flex items-center justify-center mb-2">
              <UIcon name="i-simple-icons-vuedotjs" class="text-2xl text-cyan-700" />
            </div>
            <span class="text-sm text-gray-600">Vue.js</span>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-xl flex items-center justify-center mb-2">
              <UIcon name="i-simple-icons-postgresql" class="text-2xl text-cyan-700" />
            </div>
            <span class="text-sm text-gray-600">PostgreSQL</span>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-xl flex items-center justify-center mb-2">
              <UIcon name="i-simple-icons-couchbase" class="text-2xl text-cyan-700" />
            </div>
            <span class="text-sm text-gray-600">CouchDB</span>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-xl flex items-center justify-center mb-2">
              <UIcon name="i-simple-icons-docker" class="text-2xl text-cyan-700" />
            </div>
            <span class="text-sm text-gray-600">Docker</span>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-xl flex items-center justify-center mb-2">
              <UIcon name="i-simple-icons-kubernetes" class="text-2xl text-cyan-700" />
            </div>
            <span class="text-sm text-gray-600">Kubernetes</span>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-gradient-to-r from-cyan-600 to-teal-600">
      <UContainer>
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-3xl font-bold text-white mb-4">Ready to Transform Your Radiology Workflows?</h2>
          <p class="text-lg text-cyan-100 mb-8">Increase efficiency and elevate patient care quality with ZenPACS</p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton to="/contact" size="xl" class="bg-white hover:bg-gray-100 text-cyan-600">
              Request Demo
            </UButton>
            <UButton to="/contact" size="xl" variant="outline" class="border-white text-white hover:bg-cyan-700">
              Get Quote
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>

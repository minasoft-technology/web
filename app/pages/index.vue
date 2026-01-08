<script setup lang="ts">
useHead({
  title: 'Innovative Software Solutions'
})

const capabilities = [
  {
    icon: 'i-lucide-code',
    title: 'Custom Software Development',
    description: 'Tailored solutions designed to meet your unique business requirements.'
  },
  {
    icon: 'i-lucide-building-2',
    title: 'Enterprise Solutions',
    description: 'Scalable, secure systems for large organizations with complex needs.'
  },
  {
    icon: 'i-lucide-heart-pulse',
    title: 'Healthcare Technology',
    description: 'Specialized medical imaging, PACS, DICOM, and HL7 integration solutions.'
  },
  {
    icon: 'i-lucide-message-square',
    title: 'Technical Consulting',
    description: 'Expert guidance on architecture, security, and technology strategy.'
  }
]

const stats = [
  { label: 'Products', value: '2' },
  { label: '27001 Certified', value: 'ISO' },
  { label: 'Certified', value: 'SPICE' },
  { label: 'Support', value: '24/7' }
]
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
            Innovative Software Solutions
          </h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            Custom software development, enterprise solutions, and specialized healthcare technology. ISO 27001 & SPICE certified.
          </p>
          <div class="mt-10 flex items-center justify-center gap-x-6">
            <UButton to="/products" size="xl" color="primary">
              Explore Our Solutions
            </UButton>
            <UButton to="/contact" size="xl" variant="outline">
              Contact Us
            </UButton>
          </div>

          <!-- Trust Indicators -->
          <div class="mt-16 flex flex-wrap items-center justify-center gap-8">
            <UBadge color="primary" variant="subtle" size="lg">
              <UIcon name="i-lucide-shield-check" class="mr-1" />
              ISO 27001
            </UBadge>
            <UBadge color="success" variant="subtle" size="lg">
              <UIcon name="i-lucide-award" class="mr-1" />
              SPICE
            </UBadge>
            <UBadge color="primary" variant="subtle" size="lg">
              <UIcon name="i-lucide-building" class="mr-1" />
              Enterprise Grade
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
          <UBadge color="primary" variant="subtle" class="mb-4">What We Do</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our Capabilities
          </h2>
          <p class="mt-4 text-lg text-gray-600">
            End-to-end software solutions tailored to your needs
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
          <UBadge color="primary" variant="subtle" class="mb-4">Our Products</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Featured Solutions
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
                <UBadge color="primary" variant="subtle" size="sm" class="mb-2">Healthcare</UBadge>
                <h3 class="text-2xl font-bold text-gray-900">ZenPACS</h3>
                <p class="text-primary-600 font-medium text-sm">Complete Medical Imaging Platform</p>
              </div>
            </div>
            <p class="text-gray-600 mt-4 mb-6">
              Enterprise-grade medical imaging platform with comprehensive DICOM/HL7 integration, teleradiology workflow, and multi-tenant hospital management.
            </p>
            <div class="flex flex-wrap gap-2">
              <UBadge variant="subtle" color="gray">DICOM</UBadge>
              <UBadge variant="subtle" color="gray">HL7</UBadge>
              <UBadge variant="subtle" color="gray">Teleradiology</UBadge>
            </div>
          </UCard>

          <!-- Yerimi Tut Card -->
          <UCard class="hover:shadow-xl transition-shadow cursor-pointer border-amber-100" @click="navigateTo('/products')">
            <div class="flex items-start gap-4">
              <div class="flex items-center justify-center h-20 w-20 rounded-2xl bg-white border border-gray-100 shadow-lg shrink-0">
                <img src="/yerimitut-logo.png" alt="Yerimi Tut" class="h-14 w-14 object-contain rounded-xl" />
              </div>
              <div class="flex-1">
                <UBadge color="warning" variant="subtle" size="sm" class="mb-2">Booking Platform</UBadge>
                <h3 class="text-2xl font-bold text-gray-900">Yerimi Tut</h3>
                <p class="text-amber-600 font-medium text-sm">Discovery-First Booking Platform</p>
              </div>
            </div>
            <p class="text-gray-600 mt-4 mb-6">
              Smart booking system that brings new customers to your door. Unlike generic scheduling apps, Yerimi Tut is a showroom + discovery platform.
            </p>
            <div class="flex flex-wrap gap-2">
              <UBadge variant="subtle" color="warning">Discovery</UBadge>
              <UBadge variant="subtle" color="warning">SMS Reminders</UBadge>
              <UBadge variant="subtle" color="warning">Analytics</UBadge>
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
            Let's build something great together
          </h2>
          <p class="mt-6 text-lg leading-8 text-primary-100">
            Ready to discuss your project? Get in touch with us.
          </p>
          <div class="mt-10">
            <UButton to="/contact" size="xl" class="bg-white hover:bg-gray-100 text-primary-600">
              Contact Us
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Certifications Section -->
    <section class="section-padding bg-white">
      <UContainer>
        <div class="mx-auto max-w-2xl lg:text-center mb-12">
          <UBadge color="primary" variant="subtle" class="mb-4">Certifications</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Certified Excellence
          </h2>
          <p class="mt-4 text-lg text-gray-600">
            Our commitment to quality and security is backed by international certifications
          </p>
        </div>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          <UCard class="text-center hover:shadow-xl">
            <div class="mx-auto mb-6 w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center">
              <UIcon name="i-lucide-shield-check" class="h-10 w-10 text-primary-600" />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">ISO 27001</h3>
            <p class="text-sm text-primary-600 font-medium mb-2">Information Security</p>
            <p class="text-gray-600 text-sm">
              Information Security Management System certification ensuring the highest standards of data protection.
            </p>
          </UCard>

          <UCard class="text-center hover:shadow-xl">
            <div class="mx-auto mb-6 w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
              <UIcon name="i-lucide-award" class="h-10 w-10 text-emerald-600" />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">SPICE (ISO/IEC 15504)</h3>
            <p class="text-sm text-emerald-600 font-medium mb-2">Process Excellence</p>
            <p class="text-gray-600 text-sm">
              International standard for software process improvement and capability determination.
            </p>
          </UCard>
        </div>
      </UContainer>
    </section>
  </div>
</template>

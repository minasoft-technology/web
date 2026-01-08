<script setup lang="ts">
useHead({
  title: 'About Us'
})

const values = [
  { icon: 'i-lucide-badge-check', title: 'Quality', description: 'Production-ready, thoroughly tested solutions' },
  { icon: 'i-lucide-shield', title: 'Security', description: 'ISO 27001 certified practices' },
  { icon: 'i-lucide-zap', title: 'Innovation', description: 'Modern technologies and best practices' },
  { icon: 'i-lucide-users', title: 'Partnership', description: 'Long-term relationships built on trust' }
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero-gradient section-padding">
      <UContainer>
        <div class="mx-auto max-w-3xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">About Minasoft Technology</h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            Minasoft Technology is a software development company committed to delivering high-quality, innovative solutions.
          </p>
        </div>
      </UContainer>
    </section>

    <!-- Mission -->
    <section class="section-padding bg-white">
      <UContainer>
        <div class="max-w-3xl mx-auto text-center">
          <UBadge color="primary" variant="subtle" class="mb-4">Our Purpose</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Our Mission</h2>
          <p class="mt-6 text-lg text-gray-600">
            To empower businesses with reliable, scalable software solutions that drive efficiency and growth.
          </p>
        </div>
      </UContainer>
    </section>

    <!-- Values -->
    <section class="section-padding bg-gray-50">
      <UContainer>
        <div class="mx-auto max-w-2xl lg:text-center mb-12">
          <UBadge color="primary" variant="subtle" class="mb-4">What Drives Us</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Our Values</h2>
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
          <UBadge color="primary" variant="subtle" class="mb-4">Certifications</UBadge>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Certified Excellence</h2>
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

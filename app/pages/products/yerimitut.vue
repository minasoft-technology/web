<script setup lang="ts">
useHead({
  title: 'Yerimi Tut - Discovery-First Booking Platform'
})

const mainFeatures = [
  {
    icon: 'i-lucide-search',
    title: 'Discovery Platform',
    description: 'Unlike generic scheduling apps, Yerimi Tut is a showroom + discovery platform that brings new customers to your door.'
  },
  {
    icon: 'i-lucide-calendar-check',
    title: 'Smart Booking',
    description: 'Intelligent appointment scheduling with real-time availability, automatic conflict detection and easy rescheduling.'
  },
  {
    icon: 'i-lucide-message-square',
    title: 'SMS Reminders',
    description: 'Automated SMS reminders reduce no-shows and keep your customers informed about their appointments.'
  }
]

const features = [
  {
    category: 'For Businesses',
    icon: 'i-lucide-building',
    items: [
      { icon: 'i-lucide-storefront', title: 'Business Profile', description: 'Showcase your services, photos, and reviews to attract new customers' },
      { icon: 'i-lucide-calendar', title: 'Appointment Management', description: 'Easy-to-use calendar with drag-and-drop scheduling' },
      { icon: 'i-lucide-users', title: 'Customer Database', description: 'Keep track of customer preferences and booking history' },
      { icon: 'i-lucide-chart-bar', title: 'Analytics Dashboard', description: 'Insights on bookings, revenue, and customer behavior' }
    ]
  },
  {
    category: 'For Customers',
    icon: 'i-lucide-user',
    items: [
      { icon: 'i-lucide-compass', title: 'Discover Services', description: 'Find and explore local businesses in your area' },
      { icon: 'i-lucide-clock', title: '24/7 Booking', description: 'Book appointments anytime, anywhere from any device' },
      { icon: 'i-lucide-bell', title: 'Smart Reminders', description: 'Never miss an appointment with automated notifications' },
      { icon: 'i-lucide-star', title: 'Reviews & Ratings', description: 'Share your experience and help others find great services' }
    ]
  },
  {
    category: 'Platform Features',
    icon: 'i-lucide-settings',
    items: [
      { icon: 'i-lucide-smartphone', title: 'Mobile Apps', description: 'Native iOS and Android apps for on-the-go management' },
      { icon: 'i-lucide-globe', title: 'Multi-Language', description: 'Support for Turkish and English languages' },
      { icon: 'i-lucide-credit-card', title: 'Payment Integration', description: 'Accept online payments and deposits' },
      { icon: 'i-lucide-shield', title: 'Secure & Reliable', description: 'Enterprise-grade security and 99.9% uptime' }
    ]
  }
]

const industries = [
  { name: 'Hair Salons', icon: 'i-lucide-scissors' },
  { name: 'Barber Shops', icon: 'i-lucide-user' },
  { name: 'Beauty Centers', icon: 'i-lucide-sparkles' },
  { name: 'Spas & Wellness', icon: 'i-lucide-flower-2' },
  { name: 'Clinics', icon: 'i-lucide-stethoscope' },
  { name: 'Fitness Studios', icon: 'i-lucide-dumbbell' },
  { name: 'Pet Groomers', icon: 'i-lucide-dog' },
  { name: 'Auto Services', icon: 'i-lucide-car' }
]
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
            Yerimi Tut
          </h1>
          <p class="text-xl text-amber-600 font-medium mb-4">Discovery-First Booking Platform</p>
          <p class="text-lg text-gray-600 mb-8">
            Smart booking system that brings new customers to your door. A showroom + discovery platform that helps businesses grow.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton to="/contact" size="xl" class="bg-amber-500 hover:bg-amber-600 text-white">
              Start Free Trial
            </UButton>
            <UButton href="https://www.yerimitut.com.tr" target="_blank" size="xl" variant="outline" class="border-amber-500 text-amber-600 hover:bg-amber-50">
              <UIcon name="i-lucide-external-link" class="mr-2" />
              www.yerimitut.com.tr
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Main Features -->
    <section class="section-padding bg-amber-500">
      <UContainer>
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-white mb-4">Why Yerimi Tut?</h2>
          <p class="text-lg text-amber-100">More than just a booking tool - it's a growth platform for your business</p>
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
          <UBadge color="warning" variant="subtle" class="mb-4">Industries</UBadge>
          <h2 class="text-3xl font-bold text-gray-900">Perfect for Service Businesses</h2>
          <p class="mt-4 text-lg text-gray-600">Yerimi Tut works great for any appointment-based business</p>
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
          <UBadge color="warning" variant="subtle" class="mb-4">Features</UBadge>
          <h2 class="text-3xl font-bold text-gray-900">Everything You Need</h2>
          <p class="mt-4 text-lg text-gray-600">Comprehensive tools for businesses and customers</p>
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
          <h2 class="text-3xl font-bold text-white mb-4">Ready to Grow Your Business?</h2>
          <p class="text-lg text-amber-100 mb-8">Join thousands of businesses using Yerimi Tut to attract new customers</p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton to="/contact" size="xl" class="bg-white hover:bg-gray-100 text-amber-600">
              Start Free Trial
            </UButton>
            <UButton to="/contact" size="xl" variant="outline" class="border-white text-white hover:bg-amber-600">
              Contact Sales
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>

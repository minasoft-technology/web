<template>
  <div>
    <!-- Hero - Using Yerimi Tut's dark + gold branding -->
    <section class="bg-gray-900 section-padding">
      <div class="container-custom">
        <div class="flex flex-col lg:flex-row items-center gap-12">
          <div class="flex-1">
            <span class="inline-block px-3 py-1 text-xs font-semibold bg-amber-500 text-gray-900 rounded-full mb-4">
              Booking Platform
            </span>
            <h1 class="text-4xl font-bold text-white sm:text-5xl mb-4">{{ t('products.yerimitut.name') }}</h1>
            <p class="text-xl text-amber-400 mb-2">{{ t('products.yerimitut.hero.title') }}</p>
            <p class="text-lg text-gray-300">{{ t('products.yerimitut.longDescription') }}</p>
            <div class="mt-8 flex flex-wrap gap-4">
              <a href="#" class="btn-yerimi">
                {{ t('products.yerimitut.cta.start') }}
              </a>
              <NuxtLink to="/contact" class="btn-secondary">
                {{ t('products.yerimitut.cta.demo') }}
              </NuxtLink>
            </div>
          </div>
          <div class="flex-shrink-0">
            <img src="/yerimitut-logo.png" alt="Yerimi Tut" class="w-48 h-48 lg:w-64 lg:h-64 object-contain" />
          </div>
        </div>
      </div>
    </section>

    <!-- Value Proposition -->
    <section class="section-padding bg-white">
      <div class="container-custom max-w-5xl">
        <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">{{ t('products.yerimitut.value.title') }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex items-start space-x-4 p-6 rounded-xl bg-amber-50 border border-amber-100">
            <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
            </div>
            <div>
              <h3 class="font-bold text-gray-900 mb-1">Discovery First</h3>
              <p class="text-gray-600">{{ t('products.yerimitut.value.discovery') }}</p>
            </div>
          </div>
          <div class="flex items-start space-x-4 p-6 rounded-xl bg-amber-50 border border-amber-100">
            <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h3 class="font-bold text-gray-900 mb-1">Staff Profiles</h3>
              <p class="text-gray-600">{{ t('products.yerimitut.value.profiles') }}</p>
            </div>
          </div>
          <div class="flex items-start space-x-4 p-6 rounded-xl bg-amber-50 border border-amber-100">
            <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <div>
              <h3 class="font-bold text-gray-900 mb-1">Location Based</h3>
              <p class="text-gray-600">{{ t('products.yerimitut.value.location') }}</p>
            </div>
          </div>
          <div class="flex items-start space-x-4 p-6 rounded-xl bg-amber-50 border border-amber-100">
            <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <div>
              <h3 class="font-bold text-gray-900 mb-1">SEO Optimized</h3>
              <p class="text-gray-600">{{ t('products.yerimitut.value.seo') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features for Business Owners -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom max-w-5xl">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">{{ t('products.yerimitut.features.title') }}</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Digital Showroom -->
          <div class="card">
            <div class="flex items-start space-x-4">
              <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 mb-1">{{ t('products.yerimitut.features.showroom.name') }}</h3>
                <p class="text-gray-600 text-sm">{{ t('products.yerimitut.features.showroom.description') }}</p>
              </div>
            </div>
          </div>

          <!-- Staff Profiles -->
          <div class="card">
            <div class="flex items-start space-x-4">
              <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 mb-1">{{ t('products.yerimitut.features.staff.name') }}</h3>
                <p class="text-gray-600 text-sm">{{ t('products.yerimitut.features.staff.description') }}</p>
              </div>
            </div>
          </div>

          <!-- Smart Scheduling -->
          <div class="card">
            <div class="flex items-start space-x-4">
              <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 mb-1">{{ t('products.yerimitut.features.scheduling.name') }}</h3>
                <p class="text-gray-600 text-sm">{{ t('products.yerimitut.features.scheduling.description') }}</p>
              </div>
            </div>
          </div>

          <!-- Booking Management -->
          <div class="card">
            <div class="flex items-start space-x-4">
              <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 mb-1">{{ t('products.yerimitut.features.booking.name') }}</h3>
                <p class="text-gray-600 text-sm">{{ t('products.yerimitut.features.booking.description') }}</p>
              </div>
            </div>
          </div>

          <!-- SMS Reminders -->
          <div class="card">
            <div class="flex items-start space-x-4">
              <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 mb-1">{{ t('products.yerimitut.features.sms.name') }}</h3>
                <p class="text-gray-600 text-sm">{{ t('products.yerimitut.features.sms.description') }}</p>
              </div>
            </div>
          </div>

          <!-- WhatsApp -->
          <div class="card">
            <div class="flex items-start space-x-4">
              <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 mb-1">{{ t('products.yerimitut.features.whatsapp.name') }}</h3>
                <p class="text-gray-600 text-sm">{{ t('products.yerimitut.features.whatsapp.description') }}</p>
              </div>
            </div>
          </div>

          <!-- QR Code -->
          <div class="card">
            <div class="flex items-start space-x-4">
              <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 mb-1">{{ t('products.yerimitut.features.qr.name') }}</h3>
                <p class="text-gray-600 text-sm">{{ t('products.yerimitut.features.qr.description') }}</p>
              </div>
            </div>
          </div>

          <!-- Analytics -->
          <div class="card">
            <div class="flex items-start space-x-4">
              <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-white flex-shrink-0">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 mb-1">{{ t('products.yerimitut.features.analytics.name') }}</h3>
                <p class="text-gray-600 text-sm">{{ t('products.yerimitut.features.analytics.description') }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- For Customers -->
    <section class="section-padding bg-white">
      <div class="container-custom max-w-5xl">
        <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">{{ t('products.yerimitut.customers.title') }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="(feature, index) in customerFeatures" :key="index" class="flex items-start space-x-3 p-4 rounded-lg bg-gray-50">
            <svg class="h-6 w-6 text-amber-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-gray-700 font-medium">{{ feature }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section class="section-padding bg-gray-900">
      <div class="container-custom max-w-4xl">
        <h2 class="text-3xl font-bold text-white mb-12 text-center">{{ t('products.yerimitut.pricing.title') }}</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Free Plan -->
          <div class="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            <h3 class="text-xl font-bold text-white mb-2">{{ t('products.yerimitut.pricing.free.name') }}</h3>
            <p class="text-3xl font-bold text-amber-400 mb-6">{{ t('products.yerimitut.pricing.free.price') }}</p>
            <ul class="space-y-3">
              <li v-for="(feature, index) in freeFeatures" :key="index" class="flex items-center text-gray-300">
                <svg class="h-5 w-5 text-amber-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                {{ feature }}
              </li>
            </ul>
          </div>

          <!-- Pro Plan -->
          <div class="bg-amber-500 rounded-2xl p-8 relative">
            <div class="absolute -top-3 right-6 bg-gray-900 text-amber-400 text-xs font-bold px-3 py-1 rounded-full">
              Popular
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ t('products.yerimitut.pricing.pro.name') }}</h3>
            <p class="text-3xl font-bold text-gray-900 mb-6">{{ t('products.yerimitut.pricing.pro.price') }}</p>
            <ul class="space-y-3">
              <li v-for="(feature, index) in proFeatures" :key="index" class="flex items-center text-gray-900">
                <svg class="h-5 w-5 text-gray-900 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Industries -->
    <section class="section-padding bg-white">
      <div class="container-custom max-w-4xl">
        <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">{{ t('products.yerimitut.industries.title') }}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <!-- Barbershops -->
          <div class="flex items-center space-x-4 p-5 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100/50 border border-amber-200 hover:shadow-md hover:scale-[1.02] transition-all duration-300">
            <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-amber-500 text-white flex-shrink-0">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
              </svg>
            </div>
            <span class="text-gray-800 font-medium">{{ t('products.yerimitut.industries.barbershops') }}</span>
          </div>
          <!-- Hair Salons -->
          <div class="flex items-center space-x-4 p-5 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100/50 border border-amber-200 hover:shadow-md hover:scale-[1.02] transition-all duration-300">
            <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-pink-500 text-white flex-shrink-0">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 004.5 10.5a7.464 7.464 0 01-1.15 3.993m1.989 3.559A11.209 11.209 0 008.25 10.5a3.75 3.75 0 117.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 01-3.6 9.75m6.633-4.596a18.666 18.666 0 01-2.485 5.33" />
              </svg>
            </div>
            <span class="text-gray-800 font-medium">{{ t('products.yerimitut.industries.salons') }}</span>
          </div>
          <!-- Beauty & Wellness -->
          <div class="flex items-center space-x-4 p-5 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100/50 border border-amber-200 hover:shadow-md hover:scale-[1.02] transition-all duration-300">
            <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-purple-500 text-white flex-shrink-0">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
            </div>
            <span class="text-gray-800 font-medium">{{ t('products.yerimitut.industries.beauty') }}</span>
          </div>
          <!-- Healthcare -->
          <div class="flex items-center space-x-4 p-5 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100/50 border border-amber-200 hover:shadow-md hover:scale-[1.02] transition-all duration-300">
            <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-teal-500 text-white flex-shrink-0">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <span class="text-gray-800 font-medium">{{ t('products.yerimitut.industries.healthcare') }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-amber-500">
      <div class="container-custom">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {{ t('products.yerimitut.hero.title') }}
          </h2>
          <p class="mt-6 text-lg leading-8 text-gray-800">
            {{ t('products.yerimitut.description') }}
          </p>
          <div class="mt-10 flex items-center justify-center gap-x-6">
            <a href="#" class="inline-flex items-center justify-center rounded-md bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 transition-colors">
              {{ t('products.yerimitut.cta.start') }}
            </a>
            <NuxtLink to="/contact" class="text-sm font-semibold text-gray-900 hover:underline">
              {{ t('products.yerimitut.cta.demo') }} →
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useTranslation()

const customerFeatures = computed(() => {
  const list = t('products.yerimitut.customers.list')
  return Array.isArray(list) ? list : []
})

const freeFeatures = computed(() => {
  const list = t('products.yerimitut.pricing.free.features')
  return Array.isArray(list) ? list : []
})

const proFeatures = computed(() => {
  const list = t('products.yerimitut.pricing.pro.features')
  return Array.isArray(list) ? list : []
})

useHead({
  title: 'Yerimi Tut - Discovery-First Booking Platform | Minasoft Technology',
  meta: [
    {
      name: 'description',
      content: 'Smart booking system that brings new customers to your door. Showroom pages, staff profiles, SMS reminders, and location-based discovery.',
    },
  ],
})
</script>

<style scoped>
.btn-yerimi {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.375rem;
  background-color: rgb(245 158 11);
  padding: 0.75rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: rgb(17 24 39);
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  transition: background-color 0.15s ease-in-out;
}

.btn-yerimi:hover {
  background-color: rgb(217 119 6);
}
</style>

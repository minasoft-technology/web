<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary-600 to-primary-800 section-padding relative overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute top-0 left-0 w-full h-full">
        <div class="absolute top-20 right-20 w-64 h-64 bg-white/5 rounded-full blur-2xl"></div>
        <div class="absolute bottom-10 left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
      </div>

      <div class="container-custom relative">
        <div class="mx-auto max-w-2xl text-center">
          <span class="inline-block px-4 py-1.5 text-xs font-semibold bg-white/10 text-white rounded-full mb-6 animate-fade-in-up">
            Proven Solutions
          </span>
          <h1 class="text-4xl font-bold tracking-tight text-white sm:text-6xl animate-fade-in-up delay-100" style="animation-fill-mode: both;">
            {{ t('products.title') }}
          </h1>
          <p class="mt-6 text-lg leading-8 text-primary-100 animate-fade-in-up delay-200" style="animation-fill-mode: both;">
            {{ t('products.subtitle') }}
          </p>

          <!-- Quick Nav Pills -->
          <div class="mt-10 flex flex-wrap justify-center gap-4 animate-fade-in-up delay-300" style="animation-fill-mode: both;">
            <a href="#zenpacs" class="group inline-flex items-center gap-3 px-6 py-3.5 bg-white/10 backdrop-blur-sm rounded-xl text-white shadow-lg hover:bg-white/20 hover:scale-105 transition-all duration-300 border border-white/20">
              <div class="flex items-center justify-center h-9 w-9 rounded-lg bg-white/90">
                <img src="/zenpacs.svg" alt="ZenPACS" class="h-6 w-6" />
              </div>
              <span class="font-semibold">ZenPACS</span>
              <svg class="h-4 w-4 text-white/70 group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
            </a>
            <a href="#yerimitut" class="group inline-flex items-center gap-3 px-6 py-3.5 bg-amber-400 rounded-xl text-gray-900 shadow-lg hover:bg-amber-300 hover:scale-105 transition-all duration-300">
              <div class="flex items-center justify-center h-9 w-9 rounded-lg bg-white/90">
                <img src="/yerimitut-logo.png" alt="Yerimi Tut" class="h-6 w-6 rounded" />
              </div>
              <span class="font-semibold">Yerimi Tut</span>
              <svg class="h-4 w-4 text-amber-800 group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="section-padding bg-white relative">
      <!-- Background pattern -->
      <div class="absolute inset-0 pattern-dots opacity-50"></div>

      <div class="container-custom relative">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <!-- ZenPACS Product -->
          <div id="zenpacs" class="scroll-mt-24">
            <NuxtLink to="/products/zenpacs" class="animate-on-scroll card group cursor-pointer block hover:shadow-2xl border-2 border-transparent hover:border-primary-200 transition-all duration-300">
              <div class="flex items-start gap-4 mb-6">
                <div class="flex items-center justify-center h-24 w-24 rounded-2xl bg-white flex-shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-lg border border-gray-100">
                  <img src="/zenpacs.svg" alt="ZenPACS" class="h-16 w-16 object-contain" />
                </div>
                <div class="flex-1 pt-2">
                  <span class="px-3 py-1 text-xs font-semibold bg-primary-100 text-primary-700 rounded-full">
                    {{ t('products.categories.healthcare') }}
                  </span>
                  <h2 class="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mt-3">
                    {{ t('products.zenpacs.name') }}
                  </h2>
                  <p class="text-primary-600 font-medium">
                    {{ t('products.zenpacs.tagline') }}
                  </p>
                </div>
              </div>

              <p class="text-gray-600 mb-6">
                {{ t('products.zenpacs.description') }}
              </p>

              <!-- Components Preview -->
              <div class="grid grid-cols-3 gap-3 mb-6">
                <div class="text-center p-3 bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-xl group-hover:scale-105 transition-transform">
                  <div class="h-8 w-8 mx-auto mb-1 bg-primary-600 rounded-lg flex items-center justify-center">
                    <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
                    </svg>
                  </div>
                  <p class="font-semibold text-gray-900 text-xs">EdgeServer</p>
                </div>
                <div class="text-center p-3 bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-xl group-hover:scale-105 transition-transform delay-75">
                  <div class="h-8 w-8 mx-auto mb-1 bg-primary-600 rounded-lg flex items-center justify-center">
                    <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p class="font-semibold text-gray-900 text-xs">ZenViewer</p>
                </div>
                <div class="text-center p-3 bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-xl group-hover:scale-105 transition-transform delay-100">
                  <div class="h-8 w-8 mx-auto mb-1 bg-primary-600 rounded-lg flex items-center justify-center">
                    <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                    </svg>
                  </div>
                  <p class="font-semibold text-gray-900 text-xs">GoHappy</p>
                </div>
              </div>

              <!-- Tags -->
              <div class="flex flex-wrap gap-2 mb-6">
                <span class="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">DICOM</span>
                <span class="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">HL7</span>
                <span class="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">Teleradiology</span>
                <span class="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">Multi-tenant</span>
              </div>

              <div class="flex items-center text-primary-600 font-semibold group-hover:gap-2 transition-all">
                <span>{{ t('products.viewDetails') }}</span>
                <svg class="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </NuxtLink>
          </div>

          <!-- Yerimi Tut Product -->
          <div id="yerimitut" class="scroll-mt-24">
            <NuxtLink to="/products/yerimitut" class="animate-on-scroll card group cursor-pointer block hover:shadow-2xl border-2 border-amber-100 hover:border-amber-300 transition-all duration-300">
              <div class="flex items-start gap-4 mb-6">
                <div class="flex items-center justify-center h-24 w-24 rounded-2xl bg-white flex-shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-lg border border-gray-100">
                  <img src="/yerimitut-logo.png" alt="Yerimi Tut" class="h-16 w-16 object-contain rounded-xl" />
                </div>
                <div class="flex-1 pt-2">
                  <span class="px-3 py-1 text-xs font-semibold bg-amber-100 text-amber-700 rounded-full">
                    {{ t('products.categories.booking') }}
                  </span>
                  <h2 class="text-2xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors mt-3">
                    {{ t('products.yerimitut.name') }}
                  </h2>
                  <p class="text-amber-600 font-medium">
                    {{ t('products.yerimitut.tagline') }}
                  </p>
                </div>
              </div>

              <p class="text-gray-600 mb-6">
                {{ t('products.yerimitut.description') }}
              </p>

              <!-- Features Preview -->
              <div class="grid grid-cols-3 gap-3 mb-6">
                <div class="text-center p-3 bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl group-hover:scale-105 transition-transform">
                  <div class="h-8 w-8 mx-auto mb-1 bg-amber-500 rounded-lg flex items-center justify-center">
                    <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
                    </svg>
                  </div>
                  <p class="font-semibold text-gray-900 text-xs">Showroom</p>
                </div>
                <div class="text-center p-3 bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl group-hover:scale-105 transition-transform delay-75">
                  <div class="h-8 w-8 mx-auto mb-1 bg-amber-500 rounded-lg flex items-center justify-center">
                    <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                  </div>
                  <p class="font-semibold text-gray-900 text-xs">Booking</p>
                </div>
                <div class="text-center p-3 bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl group-hover:scale-105 transition-transform delay-100">
                  <div class="h-8 w-8 mx-auto mb-1 bg-amber-500 rounded-lg flex items-center justify-center">
                    <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                    </svg>
                  </div>
                  <p class="font-semibold text-gray-900 text-xs">Analytics</p>
                </div>
              </div>

              <!-- Tags -->
              <div class="flex flex-wrap gap-2 mb-6">
                <span class="px-2 py-1 text-xs bg-amber-50 text-amber-700 rounded">Discovery</span>
                <span class="px-2 py-1 text-xs bg-amber-50 text-amber-700 rounded">SMS Reminders</span>
                <span class="px-2 py-1 text-xs bg-amber-50 text-amber-700 rounded">Mobile Apps</span>
              </div>

              <div class="flex items-center text-amber-600 font-semibold group-hover:gap-2 transition-all">
                <span>{{ t('products.viewDetails') }}</span>
                <svg class="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="py-16 bg-gray-900 text-white relative overflow-hidden">
      <div class="absolute inset-0 pattern-grid opacity-10"></div>

      <div class="container-custom relative">
        <div class="text-center mb-12 animate-on-scroll">
          <h2 class="text-2xl font-bold mb-4">Why Choose Minasoft Products?</h2>
          <p class="text-gray-400">Built with enterprise-grade technology and certified quality</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto stagger-children">
          <div class="text-center group">
            <div class="h-14 w-14 bg-primary-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-500/30 transition-colors">
              <svg class="h-7 w-7 text-primary-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-1">ISO 27001</h3>
            <p class="text-sm text-gray-400">Certified Security</p>
          </div>
          <div class="text-center group">
            <div class="h-14 w-14 bg-emerald-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-500/30 transition-colors">
              <svg class="h-7 w-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-1">SPICE</h3>
            <p class="text-sm text-gray-400">Process Excellence</p>
          </div>
          <div class="text-center group">
            <div class="h-14 w-14 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-500/30 transition-colors">
              <svg class="h-7 w-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-1">24/7</h3>
            <p class="text-sm text-gray-400">Support Available</p>
          </div>
          <div class="text-center group">
            <div class="h-14 w-14 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-purple-500/30 transition-colors">
              <svg class="h-7 w-7 text-purple-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-1">Turkey</h3>
            <p class="text-sm text-gray-400">Local Support</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Capabilities Section -->
    <section class="section-padding bg-gray-50 pattern-dots">
      <div class="container-custom">
        <div class="mx-auto max-w-2xl lg:text-center mb-12 animate-on-scroll">
          <span class="inline-block px-3 py-1 text-xs font-semibold bg-primary-100 text-primary-700 rounded-full mb-4">Services</span>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {{ t('home.capabilities.title') }}
          </h2>
          <p class="mt-4 text-lg text-gray-600">
            {{ t('home.capabilities.subtitle') }}
          </p>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 max-w-4xl mx-auto stagger-children">
          <div class="card group">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white mb-4 group-hover:scale-110 transition-transform">
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              {{ t('home.capabilities.custom.name') }}
            </h3>
            <p class="text-gray-600">
              {{ t('home.capabilities.custom.description') }}
            </p>
          </div>

          <div class="card group">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white mb-4 group-hover:scale-110 transition-transform">
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              {{ t('home.capabilities.enterprise.name') }}
            </h3>
            <p class="text-gray-600">
              {{ t('home.capabilities.enterprise.description') }}
            </p>
          </div>

          <div class="card group">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white mb-4 group-hover:scale-110 transition-transform">
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              {{ t('home.capabilities.healthcare.name') }}
            </h3>
            <p class="text-gray-600">
              {{ t('home.capabilities.healthcare.description') }}
            </p>
          </div>

          <div class="card group">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white mb-4 group-hover:scale-110 transition-transform">
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              {{ t('home.capabilities.consulting.name') }}
            </h3>
            <p class="text-gray-600">
              {{ t('home.capabilities.consulting.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section-padding bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-full">
        <div class="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full"></div>
        <div class="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full"></div>
        <div class="absolute top-1/2 right-1/4 w-24 h-24 bg-white/5 rounded-full"></div>
      </div>

      <div class="container-custom relative">
        <div class="mx-auto max-w-2xl text-center animate-on-scroll">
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

// Initialize scroll animations
useScrollAnimation()

useHead({
  title: 'Products - Minasoft Technology',
  meta: [
    {
      name: 'description',
      content: 'ZenPACS medical imaging platform and Yerimi Tut booking system from Minasoft Technology.',
    },
  ],
})
</script>

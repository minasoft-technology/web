<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient section-padding relative overflow-hidden">
      <!-- Decorative Blobs -->
      <div class="absolute top-20 left-10 w-72 h-72 bg-primary-200 opacity-30 blob blur-3xl"></div>
      <div class="absolute bottom-10 right-10 w-96 h-96 bg-primary-300 opacity-20 blob blur-3xl"></div>

      <div class="container-custom relative">
        <div class="mx-auto max-w-3xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl animate-fade-in-up">
            {{ t('home.hero.title') }}
          </h1>
          <p class="mt-6 text-lg leading-8 text-gray-600 animate-fade-in-up delay-200" style="animation-fill-mode: both;">
            {{ t('home.hero.subtitle') }}
          </p>
          <div class="mt-10 flex items-center justify-center gap-x-6 animate-fade-in-up delay-400" style="animation-fill-mode: both;">
            <NuxtLink to="/products" class="btn-primary">
              {{ t('home.hero.cta') }}
            </NuxtLink>
            <NuxtLink to="/contact" class="btn-secondary">
              {{ t('nav.contact') }}
            </NuxtLink>
          </div>

          <!-- Trust Indicators -->
          <div class="mt-16 flex flex-wrap items-center justify-center gap-8 animate-fade-in delay-600" style="animation-fill-mode: both;">
            <div class="flex items-center gap-2 text-gray-500">
              <svg class="h-5 w-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd" />
              </svg>
              <span class="text-sm font-medium">ISO 27001</span>
            </div>
            <div class="flex items-center gap-2 text-gray-500">
              <svg class="h-5 w-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd" />
              </svg>
              <span class="text-sm font-medium">SPICE</span>
            </div>
            <div class="flex items-center gap-2 text-gray-500">
              <svg class="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <span class="text-sm font-medium">Enterprise Grade</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-16 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0">
        <div class="absolute top-0 left-1/4 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
        <div class="absolute bottom-0 right-1/4 w-48 h-48 bg-white/5 rounded-full blur-xl"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div class="container-custom relative">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 animate-on-scroll">
          <!-- Products -->
          <div class="text-center group">
            <div class="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-white/10 backdrop-blur mb-4 group-hover:bg-white/20 transition-colors">
              <svg class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
            </div>
            <div class="text-3xl md:text-4xl font-bold text-white">2</div>
            <div class="text-sm text-primary-200 mt-1">Products</div>
          </div>

          <!-- ISO -->
          <div class="text-center group">
            <div class="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-white/10 backdrop-blur mb-4 group-hover:bg-white/20 transition-colors">
              <svg class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div class="text-3xl md:text-4xl font-bold text-white">ISO</div>
            <div class="text-sm text-primary-200 mt-1">27001 Certified</div>
          </div>

          <!-- SPICE -->
          <div class="text-center group">
            <div class="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-white/10 backdrop-blur mb-4 group-hover:bg-white/20 transition-colors">
              <svg class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
            </div>
            <div class="text-3xl md:text-4xl font-bold text-white">SPICE</div>
            <div class="text-sm text-primary-200 mt-1">Certified</div>
          </div>

          <!-- Support -->
          <div class="text-center group">
            <div class="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-white/10 backdrop-blur mb-4 group-hover:bg-white/20 transition-colors">
              <svg class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="text-3xl md:text-4xl font-bold text-white">24/7</div>
            <div class="text-sm text-primary-200 mt-1">Support</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Capabilities Section -->
    <section class="section-padding bg-gray-50 pattern-dots relative">
      <div class="container-custom relative">
        <div class="mx-auto max-w-2xl lg:text-center mb-12 animate-on-scroll">
          <span class="inline-block px-3 py-1 text-xs font-semibold bg-primary-100 text-primary-700 rounded-full mb-4">What We Do</span>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {{ t('home.capabilities.title') }}
          </h2>
          <p class="mt-4 text-lg text-gray-600">
            {{ t('home.capabilities.subtitle') }}
          </p>
        </div>

        <div class="feature-grid stagger-children" ref="capabilitiesGrid">
          <!-- Custom Software -->
          <div class="card group">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white mb-4 icon-hover transition-transform duration-300">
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

          <!-- Enterprise Solutions -->
          <div class="card group">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white mb-4 icon-hover transition-transform duration-300">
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

          <!-- Healthcare Technology -->
          <div class="card group">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white mb-4 icon-hover transition-transform duration-300">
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

          <!-- Technical Consulting -->
          <div class="card group">
            <div class="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white mb-4 icon-hover transition-transform duration-300">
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

    <!-- Products Section -->
    <section class="section-padding bg-white relative overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute -top-20 -right-20 w-80 h-80 bg-primary-50 rounded-full opacity-50"></div>
      <div class="absolute -bottom-20 -left-20 w-64 h-64 bg-amber-50 rounded-full opacity-50"></div>

      <div class="container-custom relative">
        <div class="mx-auto max-w-2xl lg:text-center mb-12 animate-on-scroll">
          <span class="inline-block px-3 py-1 text-xs font-semibold bg-primary-100 text-primary-700 rounded-full mb-4">Our Products</span>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {{ t('home.solutions.title') }}
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <!-- ZenPACS Card -->
          <NuxtLink to="/products/zenpacs" class="animate-on-scroll card group cursor-pointer block hover:shadow-2xl border-2 border-transparent hover:border-primary-200">
            <div class="flex items-start gap-4">
              <div class="flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <img src="/zenpacs.svg" alt="ZenPACS" class="h-14 w-14 object-contain" />
              </div>
              <div class="flex-1">
                <span class="inline-block px-2 py-0.5 text-xs font-medium bg-primary-100 text-primary-700 rounded mb-2">{{ t('products.categories.healthcare') }}</span>
                <h3 class="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {{ t('products.zenpacs.name') }}
                </h3>
                <p class="text-primary-600 font-medium text-sm">
                  {{ t('products.zenpacs.tagline') }}
                </p>
              </div>
            </div>
            <p class="text-gray-600 mt-4 mb-6">
              {{ t('products.zenpacs.description') }}
            </p>

            <!-- Feature highlights -->
            <div class="flex flex-wrap gap-2 mb-4">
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

          <!-- Yerimi Tut Card -->
          <NuxtLink to="/products/yerimitut" class="animate-on-scroll card group cursor-pointer block hover:shadow-2xl border-2 border-amber-100 hover:border-amber-300">
            <div class="flex items-start gap-4">
              <div class="flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <img src="/yerimitut-logo.png" alt="Yerimi Tut" class="h-14 w-14 object-contain rounded-xl" />
              </div>
              <div class="flex-1">
                <span class="inline-block px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 rounded mb-2">{{ t('products.categories.booking') }}</span>
                <h3 class="text-2xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                  {{ t('products.yerimitut.name') }}
                </h3>
                <p class="text-amber-600 font-medium text-sm">
                  {{ t('products.yerimitut.tagline') }}
                </p>
              </div>
            </div>
            <p class="text-gray-600 mt-4 mb-6">
              {{ t('products.yerimitut.description') }}
            </p>

            <!-- Feature highlights -->
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 text-xs bg-amber-50 text-amber-700 rounded">Discovery</span>
              <span class="px-2 py-1 text-xs bg-amber-50 text-amber-700 rounded">SMS Reminders</span>
              <span class="px-2 py-1 text-xs bg-amber-50 text-amber-700 rounded">Analytics</span>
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
    </section>

    <!-- Technology Stack Preview -->
    <section class="py-16 bg-gray-900 text-white relative overflow-hidden">
      <!-- Animated grid background -->
      <div class="absolute inset-0 pattern-grid opacity-10"></div>

      <div class="container-custom relative">
        <div class="text-center mb-12 animate-on-scroll">
          <h2 class="text-2xl font-bold mb-4">Built with Modern Technology</h2>
          <p class="text-gray-400">Enterprise-grade stack for reliability and performance</p>
        </div>

        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-12 animate-on-scroll">
          <div class="flex flex-col items-center group">
            <div class="h-12 w-12 bg-white/10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white/20 transition-colors">
              <span class="text-2xl font-bold text-primary-400">Go</span>
            </div>
            <span class="text-xs text-gray-400">Backend</span>
          </div>
          <div class="flex flex-col items-center group">
            <div class="h-12 w-12 bg-white/10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white/20 transition-colors">
              <svg class="h-6 w-6 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>
              </svg>
            </div>
            <span class="text-xs text-gray-400">Tailwind</span>
          </div>
          <div class="flex flex-col items-center group">
            <div class="h-12 w-12 bg-white/10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white/20 transition-colors">
              <svg class="h-6 w-6 text-green-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.998 2.002a9.995 9.995 0 00-4.285.969l-.011.005.011.006A9.991 9.991 0 002 12c0 5.523 4.477 10 10 10s10-4.477 10-10-4.477-10-10-10l-.002.002zm0 1.5c4.694 0 8.5 3.806 8.5 8.5 0 4.694-3.806 8.5-8.5 8.5s-8.5-3.806-8.5-8.5c0-4.694 3.806-8.5 8.5-8.5z"/>
                <path d="M11.998 5.502v13l6.5-6.5-6.5-6.5z"/>
              </svg>
            </div>
            <span class="text-xs text-gray-400">Nuxt 3</span>
          </div>
          <div class="flex flex-col items-center group">
            <div class="h-12 w-12 bg-white/10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white/20 transition-colors">
              <svg class="h-6 w-6 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.5 3.5A2 2 0 017.5 1.5h9a2 2 0 012 2v17a2 2 0 01-2 2h-9a2 2 0 01-2-2v-17zm2 0v17h9v-17h-9z"/>
              </svg>
            </div>
            <span class="text-xs text-gray-400">PostgreSQL</span>
          </div>
          <div class="flex flex-col items-center group">
            <div class="h-12 w-12 bg-white/10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white/20 transition-colors">
              <svg class="h-6 w-6 text-purple-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span class="text-xs text-gray-400">NATS</span>
          </div>
          <div class="flex flex-col items-center group">
            <div class="h-12 w-12 bg-white/10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-white/20 transition-colors">
              <svg class="h-6 w-6 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.807 18.285L13.553 2.459a1.75 1.75 0 00-3.106 0L2.193 18.285a1.75 1.75 0 001.553 2.572h16.508a1.75 1.75 0 001.553-2.572z"/>
              </svg>
            </div>
            <span class="text-xs text-gray-400">Docker</span>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="section-padding bg-gray-50 relative">
      <div class="container-custom">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="animate-on-scroll">
            <span class="inline-block px-3 py-1 text-xs font-semibold bg-primary-100 text-primary-700 rounded-full mb-4">About Us</span>
            <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
              {{ t('home.about.title') }}
            </h2>
            <p class="text-lg leading-8 text-gray-600 mb-8">
              {{ t('home.about.description') }}
            </p>
            <NuxtLink to="/about" class="btn-primary inline-flex items-center gap-2">
              {{ t('nav.about') }}
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </NuxtLink>
          </div>

          <div class="animate-on-scroll grid grid-cols-2 gap-4">
            <div class="card text-center">
              <div class="text-3xl font-bold text-primary-600 mb-2">ISO</div>
              <div class="text-sm text-gray-600">27001 Certified</div>
            </div>
            <div class="card text-center">
              <div class="text-3xl font-bold text-primary-600 mb-2">SPICE</div>
              <div class="text-sm text-gray-600">Certified Quality</div>
            </div>
            <div class="card text-center">
              <div class="text-3xl font-bold text-primary-600 mb-2">24/7</div>
              <div class="text-sm text-gray-600">Support Available</div>
            </div>
            <div class="card text-center">
              <div class="text-3xl font-bold text-primary-600 mb-2">Turkey</div>
              <div class="text-sm text-gray-600">Based Team</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section-padding bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute top-0 left-0 w-full h-full">
        <div class="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full"></div>
        <div class="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full"></div>
        <div class="absolute top-1/2 left-1/4 w-24 h-24 bg-white/5 rounded-full"></div>
      </div>

      <div class="container-custom relative">
        <div class="mx-auto max-w-2xl text-center animate-on-scroll">
          <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {{ t('contact.cta') }}
          </h2>
          <p class="mt-6 text-lg leading-8 text-primary-100">
            {{ t('contact.description') }}
          </p>
          <div class="mt-10 flex items-center justify-center gap-x-6">
            <NuxtLink to="/contact" class="btn-secondary">
              {{ t('nav.contact') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Certifications Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="mx-auto max-w-2xl lg:text-center mb-12 animate-on-scroll">
          <span class="inline-block px-3 py-1 text-xs font-semibold bg-primary-100 text-primary-700 rounded-full mb-4">Certifications</span>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {{ t('home.certifications.title') }}
          </h2>
          <p class="mt-4 text-lg text-gray-600">
            {{ t('home.certifications.description') }}
          </p>
        </div>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 max-w-4xl mx-auto stagger-children">
          <!-- ISO 27001 -->
          <div class="card text-center hover:shadow-xl group">
            <div class="relative mx-auto mb-6 w-28 h-28">
              <!-- Outer ring with animation -->
              <div class="absolute inset-0 rounded-full border-4 border-primary-600 group-hover:animate-pulse-glow"></div>
              <!-- Inner ring with gradient -->
              <div class="absolute inset-2 rounded-full border-2 border-primary-400 bg-gradient-to-br from-primary-50 to-primary-100"></div>
              <!-- Content -->
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <svg class="h-10 w-10 text-primary-600 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <span class="text-xs font-bold text-primary-700 mt-1">CERTIFIED</span>
              </div>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">
              {{ t('home.certifications.iso27001.name') }}
            </h3>
            <p class="text-sm text-primary-600 font-medium mb-2">Information Security</p>
            <p class="text-gray-600 text-sm">
              {{ t('home.certifications.iso27001.description') }}
            </p>
          </div>

          <!-- SPICE -->
          <div class="card text-center hover:shadow-xl group">
            <div class="relative mx-auto mb-6 w-28 h-28">
              <!-- Outer ring with animation -->
              <div class="absolute inset-0 rounded-full border-4 border-emerald-600 group-hover:animate-pulse-glow" style="--tw-shadow-color: rgba(16, 185, 129, 0.4)"></div>
              <!-- Inner ring with gradient -->
              <div class="absolute inset-2 rounded-full border-2 border-emerald-400 bg-gradient-to-br from-emerald-50 to-emerald-100"></div>
              <!-- Content -->
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <svg class="h-10 w-10 text-emerald-600 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
                <span class="text-xs font-bold text-emerald-700 mt-1">CERTIFIED</span>
              </div>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">
              {{ t('home.certifications.spice.name') }}
            </h3>
            <p class="text-sm text-emerald-600 font-medium mb-2">Process Excellence</p>
            <p class="text-gray-600 text-sm">
              {{ t('home.certifications.spice.description') }}
            </p>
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
  title: 'Minasoft Technology - Innovative Software Solutions',
  meta: [
    {
      name: 'description',
      content: 'ISO 27001 & SPICE certified software company. Custom development, enterprise solutions, and healthcare technology.',
    },
  ],
})
</script>

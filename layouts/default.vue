<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav class="container-custom">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center space-x-3 group">
            <img src="/minasoft.svg" alt="Minasoft" class="h-10 w-10 object-contain" />
            <div class="flex flex-col">
              <span class="text-xl font-bold text-gray-900 leading-tight">Minasoft</span>
              <span class="text-xs text-gray-500 leading-tight">Technology</span>
            </div>
          </NuxtLink>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-8">
            <NuxtLink
              to="/"
              class="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              {{ t('nav.home') }}
            </NuxtLink>
            <NuxtLink
              to="/products"
              class="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              {{ t('nav.products') }}
            </NuxtLink>
            <NuxtLink
              to="/about"
              class="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              {{ t('nav.about') }}
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              {{ t('nav.contact') }}
            </NuxtLink>

            <!-- Language Switcher -->
            <div class="flex items-center space-x-2 border-l border-gray-200 pl-8">
              <button
                @click="switchLocale('en')"
                class="text-sm font-medium transition-colors"
                :class="currentLocale === 'en' ? 'text-primary-600' : 'text-gray-500 hover:text-gray-700'"
              >
                EN
              </button>
              <span class="text-gray-300">|</span>
              <button
                @click="switchLocale('tr')"
                class="text-sm font-medium transition-colors"
                :class="currentLocale === 'tr' ? 'text-primary-600' : 'text-gray-500 hover:text-gray-700'"
              >
                TR
              </button>
            </div>
          </div>

          <!-- Mobile Menu Button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <svg
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
            >
              <path
                v-if="!mobileMenuOpen"
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
              <path
                v-else
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Mobile Menu -->
        <div
          v-if="mobileMenuOpen"
          class="md:hidden py-4 space-y-2"
        >
          <NuxtLink
            to="/"
            class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.home') }}
          </NuxtLink>
          <NuxtLink
            to="/products"
            class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.products') }}
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.about') }}
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.contact') }}
          </NuxtLink>

          <!-- Language Switcher Mobile -->
          <div class="flex items-center space-x-4 px-3 py-2">
            <button
              @click="switchLocale('en')"
              class="text-base font-medium transition-colors"
              :class="currentLocale === 'en' ? 'text-primary-600' : 'text-gray-500'"
            >
              EN
            </button>
            <button
              @click="switchLocale('tr')"
              class="text-base font-medium transition-colors"
              :class="currentLocale === 'tr' ? 'text-primary-600' : 'text-gray-500'"
            >
              TR
            </button>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white">
      <div class="container-custom py-12">
        <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <!-- Company Info -->
          <div>
            <div class="flex items-center space-x-3 mb-4">
              <img src="/minasoft.svg" alt="Minasoft" class="h-10 w-10 object-contain" />
              <div class="flex flex-col">
                <span class="text-xl font-bold text-white leading-tight">Minasoft</span>
                <span class="text-xs text-gray-400 leading-tight">Technology</span>
              </div>
            </div>
            <p class="text-gray-400 text-sm">
              {{ t('home.about.description') }}
            </p>
          </div>

          <!-- Products -->
          <div>
            <h3 class="text-sm font-semibold mb-4">{{ t('footer.products') }}</h3>
            <ul class="space-y-2">
              <li>
                <NuxtLink to="/products/zenpacs" class="text-sm text-gray-400 hover:text-white transition-colors">
                  ZenPACS
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/products/yerimitut" class="text-sm text-gray-400 hover:text-amber-400 transition-colors">
                  Yerimi Tut
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Company -->
          <div>
            <h3 class="text-sm font-semibold mb-4">{{ t('footer.company') }}</h3>
            <ul class="space-y-2">
              <li>
                <NuxtLink to="/about" class="text-sm text-gray-400 hover:text-white transition-colors">
                  {{ t('nav.about') }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/products" class="text-sm text-gray-400 hover:text-white transition-colors">
                  {{ t('nav.products') }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/contact" class="text-sm text-gray-400 hover:text-white transition-colors">
                  {{ t('nav.contact') }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Legal -->
          <div>
            <h3 class="text-sm font-semibold mb-4">{{ t('footer.legal') }}</h3>
            <ul class="space-y-2">
              <li>
                <NuxtLink to="/privacy" class="text-sm text-gray-400 hover:text-white transition-colors">
                  {{ t('footer.privacy') }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/terms" class="text-sm text-gray-400 hover:text-white transition-colors">
                  {{ t('footer.terms') }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-12 pt-8 border-t border-gray-800 text-center">
          <p class="text-primary-400 text-sm font-medium mb-2">{{ t('footer.tagline') }}</p>
          <p class="text-sm text-gray-400">{{ t('footer.copyright') }}</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const { t, locale, setLocale } = useTranslation()
const mobileMenuOpen = ref(false)

const currentLocale = computed(() => locale.value)

const switchLocale = (newLocale: 'en' | 'tr') => {
  setLocale(newLocale)
  mobileMenuOpen.value = false
}
</script>

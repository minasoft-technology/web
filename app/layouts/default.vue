<script setup lang="ts">
const { locale, setLocale, t } = useI18n()

const toggleLocale = () => {
  setLocale(locale.value === 'en' ? 'tr' : 'en')
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white border-b border-gray-200">
      <UContainer>
        <div class="flex items-center justify-between h-16">
          <NuxtLink to="/" class="flex items-center gap-2">
            <img src="/minasoft.svg" alt="Minasoft" class="h-8 w-auto" />
            <span class="font-bold text-gray-900">Minasoft Technology</span>
          </NuxtLink>

          <nav class="hidden md:flex items-center gap-6">
            <NuxtLink to="/" class="text-gray-600 hover:text-primary-600 font-medium">{{ t('nav.home') }}</NuxtLink>
            <NuxtLink to="/products" class="text-gray-600 hover:text-primary-600 font-medium">{{ t('nav.products') }}</NuxtLink>
            <NuxtLink to="/about" class="text-gray-600 hover:text-primary-600 font-medium">{{ t('nav.about') }}</NuxtLink>
            <NuxtLink to="/contact" class="text-gray-600 hover:text-primary-600 font-medium">{{ t('nav.contact') }}</NuxtLink>
          </nav>

          <div class="flex items-center gap-3">
            <button
              @click="toggleLocale"
              class="flex items-center gap-1 px-2 py-1 text-sm font-medium text-gray-600 hover:text-primary-600 border border-gray-200 rounded-md hover:border-primary-300"
            >
              <UIcon name="i-lucide-globe" class="w-4 h-4" />
              {{ locale === 'en' ? 'TR' : 'EN' }}
            </button>
            <UButton to="/contact" color="primary" variant="solid">
              {{ t('nav.contactUs') }}
            </UButton>
          </div>
        </div>
      </UContainer>
    </header>

    <!-- Main Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-50 border-t border-gray-200 py-8">
      <UContainer>
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-sm text-gray-500">
            © 2024 Minasoft Technology. {{ t('footer.rights') }}
          </p>
          <p class="text-sm text-gray-500">
            {{ t('footer.certifications') }}
          </p>
        </div>
      </UContainer>
    </footer>
  </div>
</template>

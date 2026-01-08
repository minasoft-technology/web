<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: () => t('contact.pageTitle')
})

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const loading = ref(false)

async function onSubmit() {
  loading.value = true
  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 1000))
  loading.value = false
  alert(t('contact.form.success'))
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero-gradient section-padding">
      <UContainer>
        <div class="mx-auto max-w-3xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">{{ t('contact.title') }}</h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            {{ t('contact.subtitle') }}
          </p>
        </div>
      </UContainer>
    </section>

    <!-- Contact Section -->
    <section class="section-padding bg-white">
      <UContainer>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <!-- Contact Info -->
          <div>
            <h2 class="text-2xl font-bold text-gray-900 mb-8">{{ t('contact.getInTouch') }}</h2>

            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 shrink-0">
                  <UIcon name="i-lucide-mail" class="h-6 w-6" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">{{ t('contact.email') }}</h3>
                  <a href="mailto:info@minasoft.com.tr" class="text-primary-600 hover:text-primary-700">info@minasoft.com.tr</a>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 shrink-0">
                  <UIcon name="i-lucide-phone" class="h-6 w-6" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">{{ t('contact.phone') }}</h3>
                  <a href="tel:+905325870864" class="text-primary-600 hover:text-primary-700">0532 587 08 64</a>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 shrink-0">
                  <UIcon name="i-lucide-map-pin" class="h-6 w-6" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">{{ t('contact.location') }}</h3>
                  <p class="text-gray-600">Emrah Mah. Gen. Dr. Tevfik Sağlam Cad.</p>
                  <p class="text-gray-600">No:2/67/101 Keçiören/ANKARA</p>
                </div>
              </div>
            </div>

            <!-- CTA -->
            <UCard class="mt-12 bg-primary-50">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ t('contact.slogan') }}</h3>
              <p class="text-gray-600 text-sm">{{ t('contact.sloganSubtitle') }}</p>
            </UCard>
          </div>

          <!-- Contact Form -->
          <UCard>
            <h2 class="text-2xl font-bold text-gray-900 mb-6">{{ t('contact.form.title') }}</h2>
            <UForm :state="form" class="space-y-6" @submit="onSubmit">
              <UFormField :label="t('contact.form.name')" name="name" required class="w-full">
                <UInput v-model="form.name" :placeholder="t('contact.form.namePlaceholder')" size="lg" class="w-full" />
              </UFormField>

              <UFormField :label="t('contact.form.email')" name="email" required class="w-full">
                <UInput v-model="form.email" type="email" :placeholder="t('contact.form.emailPlaceholder')" size="lg" class="w-full" />
              </UFormField>

              <UFormField :label="t('contact.form.subject')" name="subject" required class="w-full">
                <UInput v-model="form.subject" :placeholder="t('contact.form.subjectPlaceholder')" size="lg" class="w-full" />
              </UFormField>

              <UFormField :label="t('contact.form.message')" name="message" required class="w-full">
                <UTextarea v-model="form.message" :placeholder="t('contact.form.messagePlaceholder')" :rows="5" size="lg" class="w-full" />
              </UFormField>

              <UButton type="submit" size="lg" block :loading="loading">
                {{ t('contact.form.submit') }}
              </UButton>
            </UForm>
          </UCard>
        </div>
      </UContainer>
    </section>
  </div>
</template>

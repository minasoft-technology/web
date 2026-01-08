<template>
  <div>
    <!-- Hero -->
    <section class="py-20 bg-gradient-to-br from-primary-50 via-white to-primary-100 relative overflow-hidden">
      <!-- Decorative blobs -->
      <div class="absolute top-0 left-0 w-64 h-64 bg-primary-200 rounded-full opacity-20 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-primary-300 rounded-full opacity-20 blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div class="container-custom text-center relative">
        <h1 class="text-5xl md:text-6xl font-bold animate-fade-in-up">
          <span class="text-gray-900">{{ t('contact.heroTitle') }}</span>
          <span class="text-primary-600">{{ t('contact.heroTitleHighlight') }}</span>
        </h1>
        <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto animate-fade-in-up delay-200" style="animation-fill-mode: both;">
          {{ t('contact.description') }}
        </p>
      </div>
    </section>

    <!-- Contact Cards & Form Section -->
    <section class="section-padding relative overflow-hidden">
      <!-- Large background gradient -->
      <div class="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-100"></div>

      <!-- Decorative circles -->
      <div class="absolute top-20 -left-32 w-80 h-80 border-2 border-dashed border-primary-200 rounded-full opacity-40"></div>
      <div class="absolute bottom-20 -right-32 w-96 h-96 border-2 border-dashed border-primary-200 rounded-full opacity-40"></div>
      <div class="absolute top-1/3 -right-16 w-48 h-48 border-2 border-dashed border-primary-300 rounded-full opacity-30"></div>
      <div class="absolute bottom-1/3 -left-16 w-40 h-40 border-2 border-dashed border-primary-300 rounded-full opacity-30"></div>

      <!-- Decorative dots -->
      <div class="absolute bottom-20 left-20 w-5 h-5 bg-primary-500 rounded-full animate-pulse"></div>
      <div class="absolute top-40 right-32 w-4 h-4 bg-primary-400 rounded-full animate-pulse delay-300"></div>
      <div class="absolute top-1/2 left-16 w-3 h-3 bg-primary-600 rounded-full animate-pulse delay-500"></div>
      <div class="absolute bottom-40 right-20 w-4 h-4 bg-primary-300 rounded-full animate-pulse delay-700"></div>

      <!-- Pattern overlay -->
      <div class="absolute inset-0 pattern-dots opacity-30"></div>

      <div class="container-custom relative max-w-6xl">
        <!-- Info Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <!-- Company Card -->
          <div class="group bg-white rounded-2xl p-8 text-center shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div class="flex justify-center mb-6">
              <div class="h-20 w-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg class="h-10 w-10 text-primary-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                </svg>
              </div>
            </div>
            <h3 class="font-bold text-gray-900 text-lg mb-1">Minasoft Saglik Teknoloji</h3>
            <h3 class="font-bold text-gray-900 text-lg mb-4">Yazilim Danismanlik Ltd. Sti.</h3>
            <p class="text-sm text-primary-600 italic">'{{ t('contact.slogan') }}'</p>
          </div>

          <!-- Address Card -->
          <div class="group bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div class="flex justify-center mb-6">
              <div class="h-20 w-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg class="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
            </div>
            <h3 class="font-bold text-white text-xl mb-4">{{ t('contact.address') }}</h3>
            <p class="text-primary-100 leading-relaxed mb-3">
              Emrah Mah.Gen.Dr.Tevfik Saglam Cad.<br />
              No:2/67/101 Kecioren/ANKARA
            </p>
            <a href="mailto:info@minasoft.com.tr" class="inline-flex items-center gap-2 text-white font-medium hover:text-primary-200 transition-colors">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              info@minasoft.com.tr
            </a>
          </div>

          <!-- Phone Card -->
          <div class="group bg-white rounded-2xl p-8 text-center shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div class="flex justify-center mb-6">
              <div class="h-20 w-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg class="h-10 w-10 text-primary-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
            </div>
            <h3 class="font-bold text-gray-900 text-xl mb-4">{{ t('contact.phone') }}</h3>
            <a href="tel:+905325870864" class="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors">
              0532 587 08 64
            </a>
            <p class="text-sm text-gray-500 mt-2">{{ t('contact.cta') }}</p>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
          <!-- Form background decoration -->
          <div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary-50 to-transparent rounded-bl-full"></div>
          <div class="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-primary-50 to-transparent rounded-tr-full"></div>

          <div class="relative">
            <!-- Form header -->
            <div class="text-center mb-10">
              <div class="inline-flex items-center justify-center h-16 w-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl mb-4">
                <svg class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <h2 class="text-2xl font-bold text-gray-900">{{ t('contact.cta') }}</h2>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Name -->
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                  <input
                    v-model="form.name"
                    type="text"
                    :placeholder="t('contact.form.name')"
                    class="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-gray-50 hover:bg-white"
                    required
                  />
                </div>

                <!-- Phone -->
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <input
                    v-model="form.phone"
                    type="tel"
                    :placeholder="t('contact.form.phone')"
                    class="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-gray-50 hover:bg-white"
                  />
                </div>

                <!-- Email -->
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <input
                    v-model="form.email"
                    type="email"
                    :placeholder="t('contact.form.email')"
                    class="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-gray-50 hover:bg-white"
                    required
                  />
                </div>

                <!-- Subject -->
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                    </svg>
                  </div>
                  <input
                    v-model="form.subject"
                    type="text"
                    :placeholder="t('contact.form.subject')"
                    class="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-gray-50 hover:bg-white"
                    required
                  />
                </div>
              </div>

              <!-- Message -->
              <div class="relative">
                <div class="absolute top-4 left-0 pl-4 pointer-events-none">
                  <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                  </svg>
                </div>
                <textarea
                  v-model="form.message"
                  :placeholder="t('contact.form.message')"
                  rows="6"
                  class="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none bg-gray-50 hover:bg-white"
                  required
                ></textarea>
              </div>

              <!-- Submit Button -->
              <div class="flex justify-center">
                <button
                  type="submit"
                  class="group relative inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                  :disabled="isSubmitting"
                >
                  <!-- Button shine effect -->
                  <div class="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity"></div>

                  <span v-if="!isSubmitting" class="flex items-center gap-2 relative">
                    <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                    {{ t('contact.form.submit') }}
                  </span>
                  <span v-else class="flex items-center gap-2 relative">
                    <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {{ t('contact.form.sending') }}
                  </span>
                </button>
              </div>
            </form>

            <!-- Success Message -->
            <div v-if="showSuccess" class="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-xl flex items-center gap-4">
              <div class="h-12 w-12 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <p class="text-emerald-700 font-medium">{{ t('contact.form.success') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useTranslation()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const showSuccess = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true

  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 1500))

  // In production, you would send this to your backend
  console.log('Form submitted:', form)

  // Reset form
  form.name = ''
  form.phone = ''
  form.email = ''
  form.subject = ''
  form.message = ''

  isSubmitting.value = false
  showSuccess.value = true

  // Hide success message after 5 seconds
  setTimeout(() => {
    showSuccess.value = false
  }, 5000)
}

useHead({
  title: `${t('contact.title')} - Minasoft Technology`,
  meta: [{ name: 'description', content: t('contact.description') }],
})
</script>

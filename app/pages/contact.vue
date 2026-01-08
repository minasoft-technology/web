<script setup lang="ts">
useHead({
  title: 'Contact Us'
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
  alert('Thank you! Your message has been sent.')
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero-gradient section-padding">
      <UContainer>
        <div class="mx-auto max-w-3xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Contact Us</h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            Ready to discuss your project? Get in touch with us.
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
            <h2 class="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h2>

            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 shrink-0">
                  <UIcon name="i-lucide-mail" class="h-6 w-6" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">Email</h3>
                  <a href="mailto:info@minasoft.com.tr" class="text-primary-600 hover:text-primary-700">info@minasoft.com.tr</a>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 shrink-0">
                  <UIcon name="i-lucide-phone" class="h-6 w-6" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">Phone</h3>
                  <a href="tel:+905325870864" class="text-primary-600 hover:text-primary-700">0532 587 08 64</a>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 shrink-0">
                  <UIcon name="i-lucide-map-pin" class="h-6 w-6" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">Location</h3>
                  <p class="text-gray-600">Emrah Mah. Gen. Dr. Tevfik Sağlam Cad.</p>
                  <p class="text-gray-600">No:2/67/101 Keçiören/ANKARA</p>
                </div>
              </div>
            </div>

            <!-- CTA -->
            <UCard class="mt-12 bg-primary-50">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Hedeflerinize Ulaşmanın Akıllı Yolu</h3>
              <p class="text-gray-600 text-sm">We're here to help with your software development needs.</p>
            </UCard>
          </div>

          <!-- Contact Form -->
          <UCard>
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
            <UForm :state="form" class="space-y-6" @submit="onSubmit">
              <UFormField label="Your Name" name="name" required class="w-full">
                <UInput v-model="form.name" placeholder="John Doe" size="lg" class="w-full" />
              </UFormField>

              <UFormField label="Email" name="email" required class="w-full">
                <UInput v-model="form.email" type="email" placeholder="john@example.com" size="lg" class="w-full" />
              </UFormField>

              <UFormField label="Subject" name="subject" required class="w-full">
                <UInput v-model="form.subject" placeholder="How can we help?" size="lg" class="w-full" />
              </UFormField>

              <UFormField label="Message" name="message" required class="w-full">
                <UTextarea v-model="form.message" placeholder="Tell us about your project..." :rows="5" size="lg" class="w-full" />
              </UFormField>

              <UButton type="submit" size="lg" block :loading="loading">
                Send Message
              </UButton>
            </UForm>
          </UCard>
        </div>
      </UContainer>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { store } from '../data/store'

const form = reactive({ name: '', email: '', message: '' })
const sent = ref(false)

const questions = [
  { title: 'How long does delivery take?', text: 'Orders arrive in 2 to 4 working days. Delivery is free over €80.' },
  { title: 'Can I return something?', text: 'Yes. You have 30 days to return anything unworn, with its tags on.' },
  { title: 'How do I choose my size?', text: 'Our clothes fit true to size. If you are between two sizes, take the larger one.' },
]
</script>

<template>
  <section id="contact" class="scroll-mt-16 bg-[#f3ede4] px-6 py-20 lg:px-page">
    <h2 class="font-display text-4xl font-medium tracking-tight">Visit us or say hello</h2>

    <div class="mt-10 grid gap-12 lg:grid-cols-2">
      <div>
        <svg viewBox="0 0 600 300" class="w-full" role="img" aria-label="Map showing the Threadline store">
          <rect width="600" height="300" fill="#e2d9cb" />
          <path d="M0 250 C150 200 260 290 400 240 S560 210 600 225 V300 H0Z" fill="#b9cdd6" />
          <rect x="40" y="30" width="110" height="70" fill="#c9d3b4" />
          <g stroke="#fff" stroke-width="12" fill="none">
            <path d="M0 125 H600M180 0 V225M420 0 V235M0 20 L600 190" />
          </g>
          <g stroke="#fff" stroke-width="5" fill="none">
            <path d="M90 125 V220M300 0 V125M520 0 V210M180 190 H420M420 60 H600" />
          </g>
          <path d="M300 150 C270 115 270 75 300 75 S330 115 300 150Z" fill="#8a5a33" />
          <circle cx="300" cy="100" r="9" fill="#fff" />
          <text x="300" y="175" text-anchor="middle" font-size="17" font-weight="600" fill="#1c1917">Threadline</text>
        </svg>

        <div class="mt-8 grid gap-8 text-sm sm:grid-cols-2">
          <div>
            <h3 class="font-medium">Store</h3>
            <p v-for="line in store.address" :key="line" class="mt-2 text-stone-600">{{ line }}</p>
            <h3 class="mt-6 font-medium">Contact</h3>
            <p class="mt-2 text-stone-600">{{ store.phone }}</p>
            <p class="mt-2 text-stone-600">{{ store.email }}</p>
          </div>
          <div>
            <h3 class="font-medium">Opening hours</h3>
            <p v-for="row in store.hours" :key="row.days" class="mt-2 flex justify-between gap-4 text-stone-600">
              <span>{{ row.days }}</span><span>{{ row.time }}</span>
            </p>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 sm:p-10">
        <div v-if="sent" class="flex h-full flex-col items-center justify-center py-16 text-center">
          <span class="grid h-14 w-14 place-items-center rounded-full bg-[#8a5a33] text-2xl text-white">✓</span>
          <h3 class="mt-5 font-display text-2xl font-medium">Thank you, {{ form.name.trim().split(' ')[0] }}!</h3>
          <p class="mt-2 text-stone-600">We usually reply within one working day.</p>
          <p class="mt-6 text-xs text-stone-500">Concept demo: your message was not actually sent.</p>
        </div>

        <form v-else @submit.prevent="sent = true">
          <h3 class="font-display text-2xl font-medium">Send us a message</h3>
          <label class="mt-6 block text-sm">
            Name
            <input v-model="form.name" required autocomplete="name" class="mt-2 w-full border border-stone-300 px-4 py-3 text-base outline-none focus:border-stone-900" />
          </label>
          <label class="mt-4 block text-sm">
            Email
            <input v-model="form.email" type="email" required autocomplete="email" class="mt-2 w-full border border-stone-300 px-4 py-3 text-base outline-none focus:border-stone-900" />
          </label>
          <label class="mt-4 block text-sm">
            Message
            <textarea v-model="form.message" required rows="4" class="mt-2 w-full border border-stone-300 px-4 py-3 text-base outline-none focus:border-stone-900"></textarea>
          </label>
          <button class="mt-6 w-full bg-stone-900 py-4 text-sm font-medium text-white transition hover:bg-[#8a5a33]">Send message</button>
        </form>
      </div>
    </div>

    <h3 class="mt-16 font-display text-2xl font-medium">Common questions</h3>
    <div class="mt-5 divide-y divide-stone-300 border-y border-stone-300">
      <details v-for="question in questions" :key="question.title" class="py-5">
        <summary class="cursor-pointer font-medium">{{ question.title }}</summary>
        <p class="mt-3 text-stone-600">{{ question.text }}</p>
      </details>
    </div>
  </section>
</template>
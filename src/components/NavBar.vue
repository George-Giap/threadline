<script setup>
import { useShopStore } from '../stores/shop'

const shop = useShopStore()

const links = [
  { label: 'Shop all', category: 'All' },
  { label: 'Women', category: 'Women' },
  { label: 'Men', category: 'Men' },
]
</script>

<template>
    <p class="bg-stone-900 px-4 py-2 text-center text-xs tracking-wide text-stone-200">
        Free shipping on orders over €80
    </p>

    <header class="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div class="flex h-16 items-center justify-between gap-4 px-6 lg:px-page">
            <a :href="shop.productId ? '?' : '#top'" class="font-display text-xl font-semibold uppercase tracking-[0.15em] sm:text-2xl">
                Threadline
            </a>

            <nav class="hidden gap-8 text-sm md:flex">
                <a v-for="link in links"
                   :key="link.category"
                   :href="shop.productId ? '?category=' + link.category + '#shop' : '#shop'"
                   class="text-stone-600 transition hover:text-stone-900"
                   @click="shop.category = link.category">
                    {{ link.label }}
                </a>
                <a href="#contact" class="text-stone-600 transition hover:text-stone-900">Contact</a>
            </nav>

            <button class="flex items-center gap-2 text-sm font-medium" @click="shop.cartOpen = true">
                Cart
                <span class="grid h-6 min-w-6 place-items-center rounded-full bg-stone-900 px-1.5 text-xs text-white">
                    {{ shop.count }}
                </span>
            </button>
        </div>
    </header>
</template>
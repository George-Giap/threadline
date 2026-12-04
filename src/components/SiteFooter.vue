<script setup>
import { store } from '../data/store'
import { useShopStore } from '../stores/shop'

const shop = useShopStore()

const links = [
  { label: 'Shop all', category: 'All' },
  { label: 'Women', category: 'Women' },
  { label: 'Men', category: 'Men' },
]
</script>

<template>
    <footer class="bg-stone-900 px-6 py-14 text-stone-300 lg:px-page">
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
                <p class="font-display text-2xl font-semibold uppercase tracking-[0.15em] text-white">Threadline</p>
                <p class="mt-4 max-w-xs text-sm">Everyday essentials in natural colours, made to last longer than a trend.</p>
            </div>

            <div>
                <h2 class="text-sm font-medium text-white">Shop</h2>
                <ul class="mt-4 space-y-3 text-sm">
                    <li v-for="link in links" :key="link.category">
                        <a :href="shop.productId ? '?category=' + link.category + '#shop' : '#shop'"
                           class="transition hover:text-white"
                           @click="shop.category = link.category">
                            {{ link.label }}
                        </a>
                    </li>
                </ul>
            </div>

            <div>
                <h2 class="text-sm font-medium text-white">Delivery</h2>
                <ul class="mt-4 space-y-3 text-sm">
                    <li>Free on orders over €80</li>
                    <li>€5 on smaller orders</li>
                    <li>30-day returns</li>
                </ul>
            </div>

            <div>
                <h2 class="text-sm font-medium text-white">Contact</h2>
                <ul class="mt-4 space-y-3 text-sm">
                    <li>{{ store.address.join(', ') }}</li>
                    <li>{{ store.phone }}</li>
                    <li><a href="#contact" class="transition hover:text-white">{{ store.email }}</a></li>
                </ul>
            </div>
        </div>

        <div class="mt-12 flex flex-wrap justify-between gap-3 border-t border-stone-700 pt-6 text-xs text-stone-400">
            <p>Concept project. Not a real store.</p>
            <p>Designed &amp; built by George Giapitzakis</p>
        </div>
    </footer>
</template>
<script setup>
import { computed, ref } from 'vue'
import { products } from '../data/products'
import { useShopStore } from '../stores/shop'

const shop = useShopStore()
const categories = ['All', 'Women', 'Men']
const sort = ref('featured')

const visibleProducts = computed(() => {
  const list = products.filter((product) => shop.category === 'All' || product.category === shop.category)
  if (sort.value === 'low') list.sort((a, b) => a.price - b.price)
  if (sort.value === 'high') list.sort((a, b) => b.price - a.price)
  return list
})
</script>

<template>
    <section id="shop" class="scroll-mt-16 px-6 py-20 lg:px-page">
        <h2 class="font-display text-4xl font-medium tracking-tight">The collection</h2>

        <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
            <div class="flex gap-2">
                <button v-for="category in categories"
                        :key="category"
                        class="px-5 py-2 text-sm transition"
                        :class="shop.category === category ? 'bg-stone-900 text-white' : 'bg-stone-100 hover:bg-stone-200'"
                        @click="shop.category = category">
                    {{ category }}
                </button>
            </div>

            <label class="flex items-center gap-2 text-sm text-stone-600">
                Sort by
                <select v-model="sort" class="border border-stone-300 bg-white px-3 py-2 text-stone-900">
                    <option value="featured">Featured</option>
                    <option value="low">Price: low to high</option>
                    <option value="high">Price: high to low</option>
                </select>
            </label>
        </div>

        <div class="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            <a v-for="product in visibleProducts"
               :key="product.id"
               :href="'?product=' + product.id"
               target="_blank"
               class="group text-left">
                <div class="relative aspect-[4/5] overflow-hidden bg-stone-100">
                    <img :src="product.image"
                         :alt="product.name"
                         class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span v-if="product.oldPrice" class="absolute left-3 top-3 bg-[#8a5a33] px-3 py-1 text-xs text-white">
                        Sale
                    </span>
                </div>

                <h3 class="mt-4 font-medium">{{ product.name }}</h3>
                <p class="mt-1 text-sm text-stone-600">
                    €{{ product.price }}
                    <s v-if="product.oldPrice" class="ml-1 text-stone-400">€{{ product.oldPrice }}</s>
                </p>
                </a>
        </div>
    </section>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useShopStore } from '../stores/shop'

const props = defineProps({ product: { type: Object, required: true } })

const shop = useShopStore()
const color = ref(props.product.colors[0].name)
const size = ref('')

const photo = computed(() => {
  const { image, colors } = props.product
  if (color.value === colors[0].name) return image
  return image.replace('.jpg', `-${color.value.toLowerCase()}.jpg`)
})

document.title = `${props.product.name} · Threadline`
</script>

<template>
    <section class="mx-auto max-w-6xl px-6 py-10">
        <a href="?#shop" class="text-sm text-stone-600 transition hover:text-stone-900">← Back to shop</a>

        <div class="mt-6 grid gap-10 md:grid-cols-2 lg:gap-16">
            <img :src="photo" :alt="`${product.name} in ${color}`" class="aspect-[4/5] w-full bg-stone-100 object-cover" />

            <div class="flex flex-col justify-center">
                <p class="text-sm uppercase tracking-[0.2em] text-[#8a5a33]">{{ product.category }}</p>
                <h1 class="mt-3 font-display text-4xl font-medium tracking-tight sm:text-5xl">{{ product.name }}</h1>
                <p class="mt-4 text-2xl">
                    €{{ product.price }}
                    <s v-if="product.oldPrice" class="ml-2 text-lg text-stone-400">€{{ product.oldPrice }}</s>
                </p>
                <p class="mt-5 text-stone-600">{{ product.description }}</p>

                <p class="mt-8 text-sm">Colour: <strong class="font-medium">{{ color }}</strong></p>
                <div class="mt-3 flex gap-3">
                    <button v-for="option in product.colors"
                            :key="option.name"
                            :aria-label="option.name"
                            :title="option.name"
                            class="h-9 w-9 rounded-full border border-stone-300 ring-offset-2 transition"
                            :class="color === option.name ? 'ring-2 ring-stone-900' : 'hover:ring-2 hover:ring-stone-300'"
                            :style="{ backgroundColor: option.hex }"
                            @click="color = option.name"></button>
                </div>

                <p class="mt-8 text-sm">Size</p>
                <div class="mt-3 flex flex-wrap gap-2">
                    <button v-for="option in product.sizes"
                            :key="option"
                            class="h-11 min-w-11 border px-3 text-sm transition"
                            :class="size === option ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 hover:border-stone-900'"
                            @click="size = option">
                        {{ option }}
                    </button>
                </div>

                <button class="mt-10 bg-stone-900 px-8 py-4 text-sm font-medium text-white transition hover:bg-[#8a5a33] disabled:cursor-not-allowed disabled:bg-stone-300"
                        :disabled="!size"
                        @click="shop.addToCart({ ...product, image: photo }, size, color)">
                    {{ size ? 'Add to cart' : 'Select a size' }}
                </button>
            </div>
        </div>
    </section>
</template>
<script setup>
import { useShopStore } from '../stores/shop'

const shop = useShopStore()
</script>

<template>
    <section class="relative bg-[#f3ede4] lg:flex lg:h-[42rem] lg:items-center">
        <div class="relative z-10 w-full px-6 py-12 lg:px-page">
            <p class="text-xs uppercase tracking-[0.25em] text-[#8a5a33]">Autumn / Winter</p>
            <h1 class="mt-4 font-display text-4xl font-medium leading-tight tracking-tight lg:text-6xl">
                New season.<br />Clean lines.
            </h1>
            <p class="mt-4 max-w-sm text-stone-600">
                Everyday essentials in natural colours, made to last longer than a trend.
            </p>

            <div class="mt-8 flex flex-wrap gap-3">
                <a href="#shop"
                   class="bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-[#8a5a33]"
                   @click="shop.category = 'Women'">
                    Shop women
                </a>
                <a href="#shop"
                   class="border border-stone-900 px-6 py-3 text-sm font-medium transition hover:bg-stone-900 hover:text-white"
                   @click="shop.category = 'Men'">
                    Shop men
                </a>
            </div>
        </div>

        <img :src="'images/hero.jpg'"
             alt="A man in a white shirt and a woman in a camel coat"
             class="h-[26rem] w-full object-cover object-[50%_15%] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[46%] lg:[mask-image:linear-gradient(to_right,transparent,black_20%)]" />
    </section>
</template>
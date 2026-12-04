<script setup>
import { onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import ProductGrid from './components/ProductGrid.vue'
import ProductPage from './components/ProductPage.vue'
import CartDrawer from './components/CartDrawer.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { products } from './data/products'
import { useShopStore } from './stores/shop'

const shop = useShopStore()
const product = products.find((item) => item.id === shop.productId)

onMounted(() => {
  if (window.location.hash === '#shop') document.querySelector('#shop')?.scrollIntoView()
})
</script>

<template>
    <div id="top" class="min-h-screen bg-white font-sans text-stone-900">
        <NavBar />
        <main>
            <ProductPage v-if="product" :product="product" />
            <template v-else>
                <HeroSection />
                <ProductGrid />
            </template>
        </main>
        <ContactSection />
        <SiteFooter />
        <CartDrawer />
    </div>
</template>
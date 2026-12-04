<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { useShopStore } from '../stores/shop'

const FREE_SHIPPING = 80
const SHIPPING_COST = 5

const shop = useShopStore()
const step = ref('cart')
const orderNumber = ref('')
const payment = ref('card')
const form = reactive({ name: '', email: '', address: '', city: '' })

const fields = [
  { key: 'name', label: 'Full name', type: 'text', autocomplete: 'name' },
  { key: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
  { key: 'address', label: 'Address', type: 'text', autocomplete: 'street-address' },
  { key: 'city', label: 'City', type: 'text', autocomplete: 'address-level2' },
]

const payments = [
  { id: 'card', label: 'Credit or debit card', note: 'Visa, Mastercard' },
  { id: 'paypal', label: 'PayPal', note: 'Pay with your PayPal account' },
  { id: 'cash', label: 'Cash on delivery', note: 'Pay when your order arrives' },
]

const titles = computed(() => ({ cart: `Your cart (${shop.count})`, checkout: 'Checkout', done: 'Order confirmed' }))
const missing = computed(() => Math.max(0, FREE_SHIPPING - shop.total))
const shipping = computed(() => (missing.value > 0 ? SHIPPING_COST : 0))
const progress = computed(() => Math.min(100, (shop.total / FREE_SHIPPING) * 100))
const paymentLabel = computed(() => payments.find((option) => option.id === payment.value).label)
const orderLabel = computed(() => {
  if (payment.value === 'card') return `Pay €${shop.total + shipping.value}`
  return payment.value === 'paypal' ? 'Pay with PayPal' : 'Place order'
})

function placeOrder() {
  orderNumber.value = `TL-${Math.floor(100000 + Math.random() * 900000)}`
  step.value = 'done'
  shop.clearCart()
}

function onKeydown(event) {
  if (event.key === 'Escape') shop.cartOpen = false
}

watch(
  () => shop.cartOpen,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) step.value = 'cart'
    else shop.lastRemoved = null
  },
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
    <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0" leave-active-class="transition duration-300" leave-to-class="opacity-0">
        <div v-if="shop.cartOpen" class="fixed inset-0 z-40 bg-black/50" @click="shop.cartOpen = false"></div>
    </Transition>

    <Transition enter-active-class="transition duration-300" enter-from-class="translate-x-full" leave-active-class="transition duration-300" leave-to-class="translate-x-full">
        <aside v-if="shop.cartOpen"
               role="dialog"
               aria-modal="true"
               :aria-label="titles[step]"
               class="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl">
            <div class="flex items-center justify-between border-b border-stone-200 px-6 py-5">
                <h2 class="font-display text-2xl font-medium">{{ titles[step] }}</h2>
                <button aria-label="Close cart" class="h-10 w-10 text-xl transition hover:bg-stone-100" @click="shop.cartOpen = false">✕</button>
            </div>

            <!-- Undo -->
            <div v-if="shop.lastRemoved && step === 'cart'" class="flex items-center justify-between gap-4 bg-stone-900 px-6 py-3 text-sm text-white">
                <span>{{ shop.lastRemoved.item.name }} removed</span>
                <button class="font-medium underline underline-offset-4" @click="shop.undoRemove()">Undo</button>
            </div>

            <!-- Επιβεβαίωση -->
            <div v-if="step === 'done'" class="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span class="grid h-16 w-16 place-items-center rounded-full bg-[#8a5a33] text-3xl text-white">✓</span>
                <h3 class="mt-6 font-display text-3xl font-medium">Thank you, {{ form.name.trim().split(' ')[0] }}!</h3>
                <p class="mt-3 text-stone-600">Your order <strong>{{ orderNumber }}</strong> has been placed.</p>
                <p class="mt-1 text-sm text-stone-600">Payment method: {{ paymentLabel }}</p>
                <button class="mt-8 bg-stone-900 px-8 py-4 text-sm font-medium text-white transition hover:bg-[#8a5a33]" @click="shop.cartOpen = false">
                    Continue shopping
                </button>
                <p class="mt-6 text-xs text-stone-500">Concept demo: no payment was taken and nothing will be shipped.</p>
            </div>

            <!-- Άδειο καλάθι -->
            <div v-else-if="!shop.items.length" class="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
                <p class="text-stone-600">Your cart is empty.</p>
                <button class="bg-stone-900 px-8 py-4 text-sm font-medium text-white transition hover:bg-[#8a5a33]" @click="shop.cartOpen = false">
                    Continue shopping
                </button>
            </div>

            <template v-else>
                <!-- Προϊόντα -->
                <template v-if="step === 'cart'">
                    <div class="bg-[#f3ede4] px-6 py-4 text-sm">
                        <p v-if="missing">You are <strong>€{{ missing }}</strong> away from free shipping.</p>
                        <p v-else>You have free shipping! 🎉</p>
                        <div class="mt-3 h-1.5 bg-white">
                            <div class="h-full bg-[#8a5a33] transition-all duration-500" :style="{ width: progress + '%' }"></div>
                        </div>
                    </div>

                    <ul class="flex-1 divide-y divide-stone-200 overflow-y-auto px-6">
                        <li v-for="item in shop.items" :key="`${item.id}-${item.size}-${item.color}`" class="flex gap-4 py-5">
                            <img :src="item.image" :alt="item.name" class="h-28 w-24 shrink-0 object-cover" />
                            <div class="flex flex-1 flex-col">
                                <div class="flex justify-between gap-3">
                                    <h3 class="font-medium">{{ item.name }}</h3>
                                    <p>€{{ item.price * item.quantity }}</p>
                                </div>
                                <p class="mt-1 text-sm text-stone-500">{{ item.color }} · {{ item.size }}</p>
                                <div class="mt-auto flex items-center justify-between">
                                    <div class="flex items-center border border-stone-300">
                                        <button :aria-label="`Remove one ${item.name}`"
                                                :disabled="item.quantity === 1"
                                                class="h-9 w-9 hover:bg-stone-100 disabled:cursor-not-allowed disabled:text-stone-300 disabled:hover:bg-white"
                                                @click="shop.changeQuantity(item, -1)">
                                            −
                                        </button>
                                        <span class="w-8 text-center text-sm">{{ item.quantity }}</span>
                                        <button :aria-label="`Add one ${item.name}`" class="h-9 w-9 hover:bg-stone-100" @click="shop.changeQuantity(item, 1)">+</button>
                                    </div>
                                    <button :aria-label="`Remove ${item.name} from cart`"
                                            title="Remove"
                                            class="grid h-9 w-9 place-items-center text-stone-500 transition hover:bg-red-50 hover:text-red-600"
                                            @click="shop.removeItem(item)">
                                        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                            <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </li>
                    </ul>
                </template>

                <!-- Αποστολή και πληρωμή -->
                <form v-else id="checkout-form" class="flex-1 overflow-y-auto px-6 py-6" @submit.prevent="placeOrder">
                    <button type="button" class="text-sm text-stone-600 hover:text-stone-900" @click="step = 'cart'">← Back to cart</button>

                    <h3 class="mt-6 font-display text-xl font-medium">Delivery</h3>
                    <label v-for="field in fields" :key="field.key" class="mt-4 block text-sm">
                        {{ field.label }}
                        <input v-model="form[field.key]"
                               :type="field.type"
                               :autocomplete="field.autocomplete"
                               required
                               class="mt-2 w-full border border-stone-300 px-4 py-3 text-base outline-none focus:border-stone-900" />
                    </label>

                    <h3 class="mt-8 font-display text-xl font-medium">Payment</h3>
                    <label v-for="option in payments"
                           :key="option.id"
                           class="mt-3 flex cursor-pointer items-center gap-4 border p-4 transition"
                           :class="payment === option.id ? 'border-stone-900 bg-stone-50' : 'border-stone-300 hover:border-stone-500'">
                        <input v-model="payment" type="radio" name="payment" :value="option.id" class="h-4 w-4 accent-stone-900" />
                        <span>
                            <span class="block text-sm font-medium">{{ option.label }}</span>
                            <span class="block text-xs text-stone-500">{{ option.note }}</span>
                        </span>
                    </label>

                    <!-- Έτοιμη ψεύτικη κάρτα -->
                    <div v-if="payment === 'card'" class="mt-4 rounded-xl bg-gradient-to-br from-stone-900 to-[#8a5a33] p-6 text-white">
                        <p class="text-xs uppercase tracking-[0.2em] text-stone-300">Demo card</p>
                        <p class="mt-6 text-lg tracking-[0.15em]">•••• •••• •••• 4242</p>
                        <div class="mt-4 flex justify-between text-sm">
                            <span>{{ form.name || 'Your name' }}</span>
                            <span>12/30</span>
                        </div>
                    </div>

                    <p class="mt-5 text-xs text-stone-500">Concept demo: no payment is taken and your details are not sent or saved anywhere.</p>
                </form>

                <!-- Σύνολο -->
                <div class="border-t border-stone-200 px-6 py-5 text-sm">
                    <div class="space-y-2">
                        <p class="flex justify-between text-stone-600"><span>Subtotal</span><span>€{{ shop.total }}</span></p>
                        <p class="flex justify-between text-stone-600"><span>Shipping</span><span>{{ shipping ? '€' + shipping : 'Free' }}</span></p>
                        <p class="flex justify-between pt-2 text-lg font-medium"><span>Total</span><span>€{{ shop.total + shipping }}</span></p>
                    </div>
                    <button v-if="step === 'cart'" key="checkout" type="button" class="mt-5 w-full bg-stone-900 py-4 font-medium text-white transition hover:bg-[#8a5a33]" @click="step = 'checkout'">
                        Checkout
                    </button>
                    <button v-else key="order" type="submit" form="checkout-form" class="mt-5 w-full bg-stone-900 py-4 font-medium text-white transition hover:bg-[#8a5a33]">
                        {{ orderLabel }}
                    </button>
                </div>
            </template>
        </aside>
    </Transition>
</template>
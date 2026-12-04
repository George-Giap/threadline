import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'threadline-cart'

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export const useShopStore = defineStore('shop', () => {
  const params = new URLSearchParams(window.location.search)

  const productId = ref(Number(params.get('product')))
  const category = ref(params.get('category') ?? 'All')
  const cartOpen = ref(false)
  const items = ref(loadCart())
  const lastRemoved = ref(null)

  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const total = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))

  watch(items, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)), { deep: true })

  // Κρατάει το καλάθι ίδιο σε όλες τις ανοιχτές καρτέλες
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      items.value = loadCart()
      lastRemoved.value = null
    }
  })

  function addToCart(product, size, color) {
    const existing = items.value.find(
      (item) => item.id === product.id && item.size === size && item.color === color,
    )
    if (existing) {
      existing.quantity++
    } else {
      const { id, name, price, image } = product
      items.value.push({ id, name, price, image, size, color, quantity: 1 })
    }
    lastRemoved.value = null
    cartOpen.value = true
  }

  function changeQuantity(item, amount) {
    item.quantity = Math.max(1, item.quantity + amount)
  }

  function removeItem(item) {
    const index = items.value.indexOf(item)
    lastRemoved.value = { item: { ...item }, index }
    items.value.splice(index, 1)
  }

  function undoRemove() {
    const { item, index } = lastRemoved.value
    items.value.splice(index, 0, item)
    lastRemoved.value = null
  }

  function clearCart() {
    items.value = []
    lastRemoved.value = null
  }

  return {
    productId, category, cartOpen, items, lastRemoved, count, total,
    addToCart, changeQuantity, removeItem, undoRemove, clearCart,
  }
})
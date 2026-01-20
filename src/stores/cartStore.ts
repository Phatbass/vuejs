import { ref } from 'vue'
import type { ProductCartInterfaces } from '@/interfaces/productCartInterfaces'

const STORAGE_KEY = 'cartProducts'

const cartProducts = ref<ProductCartInterfaces[]>([])

// Load cart from sessionStorage on initialization
const loadFromStorage = () => {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    if (stored && cartProducts.value.length === 0) {
      cartProducts.value = JSON.parse(stored)
      return true
    }
  } catch (error) {
    console.error('Failed to load cart from sessionStorage:', error)
  }
  return false
}

// Save cart to sessionStorage
const saveToStorage = () => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cartProducts.value))
  } catch (error) {
    console.error('Failed to save cart to sessionStorage:', error)
  }
}

// Add or update product in cart
const addProductToCart = (data: ProductCartInterfaces) => {
  const existing = cartProducts.value.find((item) => item.id === data.id)
  if (!existing) {
    cartProducts.value.push(data)
  } else {
    Object.assign(existing, data)
  }

  // Remove items with count 0
  cartProducts.value = cartProducts.value.filter((item) => item.count > 0)
  saveToStorage()
}

// Remove product from cart
const removeProductFromCart = (id: number) => {
  cartProducts.value = cartProducts.value.filter((item) => item.id !== id)
  saveToStorage()
}

// Clear cart
const clearCart = () => {
  cartProducts.value = []
  sessionStorage.removeItem(STORAGE_KEY)
}

// Get total count of items in cart
const getTotalCount = () => {
  return cartProducts.value.reduce((total, item) => total + item.count, 0)
}

// Get total sum of items in cart
const getTotalSum = () => {
  return cartProducts.value.reduce((total, item) => total + item.sum, 0)
}

export const useCartStore = () => {
  loadFromStorage()

  return {
    cartProducts,
    loadFromStorage,
    addProductToCart,
    removeProductFromCart,
    clearCart,
    getTotalCount,
    getTotalSum
  }
}

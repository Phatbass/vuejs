import { ref } from 'vue'
import type { ProductItemInterfaces } from '@/interfaces/productItemInterfaces'

const STORAGE_KEY = 'productItems'

const productItems = ref<ProductItemInterfaces[]>([])

// Load products from sessionStorage on initialization
const loadFromStorage = () => {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    if (stored) {
      productItems.value = JSON.parse(stored)
      return true
    }
  } catch (error) {
    console.error('Failed to load products from sessionStorage:', error)
  }
  return false
}

// Save products to sessionStorage
const saveToStorage = () => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(productItems.value))
  } catch (error) {
    console.error('Failed to save products to sessionStorage:', error)
  }
}

// Set products and save to storage
const setProducts = (products: ProductItemInterfaces[]) => {
  productItems.value = products
  saveToStorage()
}

// Add a single product
const addProduct = (product: ProductItemInterfaces) => {
  productItems.value.push(product)
  saveToStorage()
}

export const useProductStore = () => {
  return {
    productItems,
    loadFromStorage,
    setProducts,
    addProduct
  }
}

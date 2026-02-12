import axios from 'axios'
import type { ProductItemInterfaces } from '@/interfaces/productItemInterfaces'
import { useProductStore } from '@/stores/productStore'

const API_URL = 'https://fakestoreapi.com/products'

/**
 * Load products from sessionStorage or fetch from API
 */
export const loadProducts = async (): Promise<void> => {
  const productStore = useProductStore()

  // Try to load from sessionStorage first
  const hasStoredProducts = productStore.loadFromStorage()

  // If no products in storage, fetch from API
  if (!hasStoredProducts || productStore.productItems.length === 0) {
    try {
      const response = await axios.get<ProductItemInterfaces[]>(API_URL)
      productStore.setProducts([...response.data])
    } catch (error) {
      console.error('Failed to fetch products:', error)
      throw error
    }
  }
}

/**
 * Get product by id from the store, or fetch from API if not found
 */
export const getProductById = async (id: number): Promise<ProductItemInterfaces | undefined> => {
  const productStore = useProductStore()

  productStore.loadFromStorage()

  // First, check if product exists in store
  const existingProduct = productStore.productItems.find((product) => product.id === id)
  if (existingProduct) {
    return existingProduct
  }

  // If not found in store, fetch from API
  try {
    const response = await axios.get<ProductItemInterfaces>(`${API_URL}/${id}`)
    const product = response.data

    // Add to the store if it doesn't already exist
    const alreadyExists = productStore.productItems.some((p) => p.id === product.id)
    if (!alreadyExists) {
      productStore.addProduct(product)
    }

    return product
  } catch (error) {
    console.error(`Failed to fetch product ${id} from API:`, error)
    return undefined
  }
}

export const getProductImageUrl = (image: string) => {
  return image.trim() !== '' ? image.trim() : '/images/96x96.png'
}
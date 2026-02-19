import {defineStore} from 'pinia'
import type {ProductCartInterfaces} from '@/interfaces/productCartInterfaces'
import type {CartStateInterfaces} from "@/interfaces/cartStateInterfaces.ts";

const STORAGE_KEY = 'cartProducts'

export const useCartStore = defineStore('cart', {
  state: (): CartStateInterfaces => ({
    cartProducts: <ProductCartInterfaces[]>[]
  }),
  getters: {
    getTotalCount(state): number {
      return state.cartProducts.reduce((total, item) => total + item.count, 0)
    },
    getTotalSum(state): number {
      return state.cartProducts.reduce((total, item) => total + item.sum, 0)
    }
  },
  actions: {
    loadFromStorage(): boolean {
      try {
        const stored = sessionStorage.getItem(STORAGE_KEY)
        if (stored !== null && this.cartProducts.length === 0) {
          this.cartProducts = JSON.parse(stored)
          return true
        }
      } catch (error) {
        console.error('Failed to load cart from sessionStorage:', error)
      }
      return false
    },
    saveToStorage(): void {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this.cartProducts))
      } catch (error) {
        console.error('Failed to save cart to sessionStorage:', error)
      }
    },
    addProductToCart(data: ProductCartInterfaces): void {
      const existing = this.cartProducts.find((item) => item.id === data.id)
      if (!existing) {
        this.cartProducts.push(data)
      } else {
        Object.assign(existing, data)
      }
      this.cartProducts = this.cartProducts.filter((item) => item.count > 0)
      this.saveToStorage()
    },
    removeProductFromCart(id: number): void {
      this.cartProducts = this.cartProducts.filter((item) => item.id !== id)
      this.saveToStorage()
    },
    clearCart(): void {
      this.cartProducts = []
      sessionStorage.removeItem(STORAGE_KEY)
    }
  }
})

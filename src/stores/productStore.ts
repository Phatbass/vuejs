import {defineStore} from 'pinia'
import type {ProductStateInterfaces} from "@/interfaces/productStateInterfaces.ts";
import type {ProductItemInterfaces} from "@/interfaces/productItemInterfaces.ts";

const STORAGE_KEY = 'productItems'

export const useProductStore = defineStore('product', {
    state: (): ProductStateInterfaces => ({
        productItems: []
    }),
    actions: {
        loadFromStorage() {
            try {
                const stored = sessionStorage.getItem(STORAGE_KEY)
                if (stored !== null && this.productItems.length === 0) {
                    this.productItems = JSON.parse(stored)
                    return true
                }
            } catch (error) {
                console.error('Failed to load products from sessionStorage:', error)
            }
            return false
        },
        saveToStorage() {
            try {
                sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this.productItems))
            } catch (error) {
                console.error('Failed to save products to sessionStorage:', error)
            }
        },
        setProducts(products: ProductItemInterfaces[]) {
            this.productItems = products
            this.saveToStorage()
        },
        addProduct(product: ProductItemInterfaces) {
            this.productItems.push(product)
            this.saveToStorage()
        }
    }
})


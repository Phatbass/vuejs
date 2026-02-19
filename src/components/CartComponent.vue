<script setup lang="ts">
import {onMounted, ref, watch} from 'vue'
import CartForm from "@/components/Form/CartForm.vue"
import {useCartStore} from '@/stores/cartStore'
import {getProductById, loadProducts} from '@/services/productService'
import type {ProductItemInterfaces} from '@/interfaces/productItemInterfaces'
import type {ProductCartInterfaces} from '@/interfaces/productCartInterfaces'

const cartStore = useCartStore()

interface CartProductWithDetails extends ProductCartInterfaces {
  product?: ProductItemInterfaces
}

const cartProductsWithDetails = ref<CartProductWithDetails[]>([])

const loadCartProducts = async (): Promise<void> => {
  cartProductsWithDetails.value = await Promise.all(
    cartStore.cartProducts.map(async (cartProduct) => {
      const product = await getProductById(cartProduct.id)
      return {
        ...cartProduct,
        product
      }
    })
  )
}

const getImageUrl = (image: string): string => {
  return image.trim() !== '' ? image : '/images/96x96.png'
}

onMounted(async (): Promise<void> => {
  await loadProducts()
  await loadCartProducts()
})

// Watch for changes in cart products
watch(() => cartStore.cartProducts, async (): Promise<void> => {
  await loadCartProducts()
}, {deep: true})
</script>

<template>
  <div class="fixed-grid has-4-cols">
    <div class="grid">
      <div class="cell is-col-span-3">
        <h1 class="title">Cart</h1>
      </div>
    </div>
  </div>

  <div class="card" v-for="cartItem in cartProductsWithDetails" :key="cartItem.id">
    <div class="card-content">
      <div v-if="cartItem.product" class="media">
        <div class="media-left">
          <figure class="image is-96x96 is-1by1">
            <img
              loading="lazy"
              :src=getImageUrl(cartItem.product.image)
              :alt="cartItem.product.title"
            />
          </figure>
        </div>
        <div class="media-content">
          <p class="title is-5">{{ cartItem.product.title }}</p>
          <p class="subtitle is-6">{{ cartItem.product.category }}</p>
          <p class="is-size-7">{{ cartItem.product.description }}</p>
        </div>
      </div>
      <div v-else>
        <p class="title is-5">Product ID: {{ cartItem.id }}</p>
        <p class="has-text-danger">Product information not found</p>
      </div>
      <div class="content mt-4">
        <div class="columns">
          <div class="column">
            <p><strong>Unit Price:</strong> ${{ cartItem.price.toFixed(2) }}</p>
          </div>
          <div class="column">
            <p><strong>Quantity:</strong> {{ cartItem.count }}</p>
          </div>
          <div class="column">
            <p><strong>Total:</strong> ${{ cartItem.sum.toFixed(2) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <CartForm
    :cart-products="cartStore.cartProducts"
  />

</template>

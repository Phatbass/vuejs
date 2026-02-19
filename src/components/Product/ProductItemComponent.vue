<script setup lang="ts">
import {ref, onMounted, computed} from 'vue'
import {useRoute, useRouter} from 'vue-router'
import {getProductById, getProductImageUrl, loadProducts} from '@/services/productService'
import {
  addProductToCart,
  checkAndReturnCountIfProductExistsInCart,
  getDiscountSum as calculateDiscountSum,
  getSum as calculateSum
} from '@/services/cartService'
import type {ProductItemInterfaces} from '@/interfaces/productItemInterfaces'

const route = useRoute()
const router = useRouter()
const product = ref<ProductItemInterfaces | undefined>(undefined)
const loading = ref<boolean>(true)
const error = ref<string | null>(null)
const count = ref<number>(0)

interface Props {
  discount: number
}

const props = withDefaults(defineProps<Props>(), {
  discount: 0
});

onMounted(async () => {
  await loadProducts()

  const productId = Number(route.params.id)
  if (isNaN(productId)) {
    error.value = 'Invalid product ID'
    loading.value = false
    return
  }

  try {
    const fetchedProduct = await getProductById(productId)
    if (fetchedProduct) {
      product.value = fetchedProduct

      const cartItemCount = checkAndReturnCountIfProductExistsInCart(productId)
      if (cartItemCount) {
        count.value = cartItemCount
      }
    } else {
      error.value = 'Product not found'
    }
  } catch (err) {
    error.value = 'Failed to load product'
    console.error('Error loading product:', err)
  } finally {
    loading.value = false
  }
})

const getSum = computed<string>(() => {
  if (!product.value) return '0.00'
  return calculateSum(product.value.price, count.value).toFixed(2)
})

const getDiscountSum = computed<string>(() => {
  if (!product.value) return '0.00'
  return calculateDiscountSum(product.value.price, count.value, props.discount).toFixed(2)
})

const incrementHandler = (): void => {
  count.value++
  addToCart()
}

const decrementHandler = (): void => {
  if (count.value === 0) {
    return
  }
  count.value--
  addToCart()
}

const addToCart = (): void => {
  if (!product.value) {
    return
  }

  addProductToCart(product.value.id, product.value.price, count.value, props.discount)
}
</script>

<template>
  <div v-if="loading" class="container mt-6">
    <div class="has-text-centered">
      <p class="is-size-4">Loading product...</p>
    </div>
  </div>

  <div v-else-if="error" class="container mt-6">
    <div class="notification is-danger">
      <p>{{ error }}</p>
      <button class="button is-light mt-3" @click="router.push('/')">Go back to home</button>
    </div>
  </div>

  <div v-else-if="product" class="container mt-6">
    <div class="columns">
      <div class="column is-half">
        <figure class="image">
          <img
            loading="lazy"
            :src="getProductImageUrl(product.image)"
            :alt="product.title"
            class="product-image"
          />
        </figure>
      </div>
      <div class="column is-half">
        <h1 class="title is-2">{{ product.title }}</h1>
        <p class="subtitle is-4 has-text-primary">{{ product.category }}</p>

        <div class="content mt-4">
          <p class="is-size-5"><strong>Price:</strong> ${{ product.price.toFixed(2) }}</p>
          <p v-if="discount > 0" class="is-size-6 has-text-success">
            <strong>Discount:</strong> {{ discount }}% off
          </p>
          <p class="mt-4">{{ product.description }}</p>
        </div>

        <div class="box mt-4">
          <div class="field is-grouped is-grouped-centered">
            <div class="control">
              <button
                class="button is-large"
                @click="decrementHandler"
                :disabled="count === 0"
              >
                -
              </button>
            </div>
            <div class="control">
              <span class="button is-large is-static">{{ count }}</span>
            </div>
            <div class="control">
              <button class="button is-large" @click="incrementHandler">+</button>
            </div>
          </div>

          <div class="has-text-centered mt-4">
            <p class="is-size-4">
              <strong>Subtotal:</strong> ${{ getSum }}
            </p>
            <p v-if="discount > 0 && count > 0" class="is-size-5 has-text-success">
              <strong>With discount:</strong> ${{ getDiscountSum }}
            </p>
          </div>
        </div>

        <div class="buttons mt-4">
          <button
            class="button is-primary is-large"
            @click="router.push('/cart')"
            :disabled="count === 0"
          >
            View Cart
          </button>
          <button class="button is-light is-large" @click="router.push('/')">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

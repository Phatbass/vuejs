<script setup lang="ts">
import {computed, watch, onMounted, ref} from 'vue';
import {
  addProductToCart,
  checkAndReturnCountIfProductExistsInCart,
  getDiscountSum as calculateDiscountSum,
  getSum as calculateSum
} from '@/services/cartService';
import {getProductImageUrl} from "@/services/productService.ts";

const props = defineProps({
  id: {
    type: Number,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    default: 0
  },
  discount: {
    type: Number,
    default: 0
  },
})

const count = ref<number>(0)
const showDiscountSum = ref<boolean>(false)

onMounted(() => {
  if (props.discount > 0) {
    showDiscountSum.value = true
  }

  const cartItemCount = checkAndReturnCountIfProductExistsInCart(props.id)
  if (cartItemCount) {
    count.value = cartItemCount
  }
})

const incrementHandler = () => {
  count.value++
}

const decrementHandler = () => {
  if (count.value === 0) {
    return
  }

  count.value--
}

const getSum = computed(() => {
  return calculateSum(props.price, count.value).toFixed(2)
})

const getDiscountSum = computed(() => {
  return calculateDiscountSum(props.price, count.value, props.discount).toFixed(2)
})

const addProductToCartHandler = watch(count, () => {
  addProductToCart(props.id, props.price, count.value, props.discount)
})

defineExpose({
  addProductToCartHandler
})
</script>

<template>
  <div class="cell">
    <div class="card">
      <div class="card-content">
        <div class="content">
          <div class="media">
            <div class="media-left">
              <figure class="image is-64x64 is-1by1">
                <img :src="getProductImageUrl(image)" :alt="title" loading="lazy"/>
              </figure>
            </div>
          </div>
          <h4>{{ title }}</h4>
          <p>{{ category }}</p>
          <p>Price: {{ price }}</p>
          <p>Discount: {{ discount }}</p>
          <div class="product-item__counter">
            <button @click="decrementHandler" class="button is-small">-</button>
            <span>{{ count }}</span>
            <button @click="incrementHandler" class="button is-small">+</button>
          </div>
          <p class="product-item__sum">Sum: {{ getSum }}</p>
          <p v-if="showDiscountSum" class="product-item__sum">Discount sum: {{ getDiscountSum }}</p>
          <p>
            <RouterLink :to="`/product/${id}`">Show more</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

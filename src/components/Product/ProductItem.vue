<script setup lang="ts">
import {computed, watch, onMounted, ref} from 'vue';
import type {ProductCartInterfaces} from "@/interfaces/productCartInterfaces.ts";

const props = defineProps({
  id: {
    type: Number,
    required: true
  },
  title: {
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
  }
})

const count = ref(0)
const showDiscountSum = ref(false)

onMounted(() => {
  if (props.discount > 0) {
    showDiscountSum.value = true
  }
})

const emit = defineEmits<{
  addProductToCart: [data: ProductCartInterfaces]
}>()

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
  return (props.price * count.value).toFixed(2)
})

const getDiscountSum = computed(() => {
  const discountMultiplier = 1 - props.discount / 100
  return (props.price * count.value * discountMultiplier).toFixed(2)
})

const addProductToCartHandler = watch(count, () => {
  const sum = props.discount > 0
    ? parseFloat(getDiscountSum.value)
    : parseFloat(getSum.value)

  emit('addProductToCart', {
    id: props.id,
    price: props.price,
    count: count.value,
    sum: sum
  })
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
          <h4>{{ title }}</h4>
          <p>{{ category }}</p>
          <p>Price: {{ price }}</p>
          <div class="product-item__counter">
            <button @click="decrementHandler">-</button>
            <span>{{ count }}</span>
            <button @click="incrementHandler">+</button>
          </div>
          <p class="product-item__sum">Sum: {{ getSum }}</p>
          <p v-if="showDiscountSum" class="product-item__sum">Discount sum: {{ getDiscountSum }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-item__counter span {
  padding: 5px;
}

.product-item__sum {
  margin-top: 5px;
  font-weight: bold;
}
</style>

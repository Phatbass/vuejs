<script setup lang="ts">
import type {ProductItemInterfaces} from '@/interfaces/productItemInterfaces';
import ProductItem from './ProductItem.vue';
import {ref, onMounted, computed} from 'vue'
import axios from 'axios'

const productItems = ref<ProductItemInterfaces[]>([])

const props = defineProps({
  filterTitle: {
    type: String,
    required: false,
    default: ''
  },
  filterPriceFrom: {
    type: Number,
    required: false,
    default: 0
  },
  filterPriceTo: {
    type: Number,
    required: false,
    default: 0
  },
  discount: {
    type: Number,
    default: 0
  }
})

onMounted(async () => {
  try {
    const response = await axios.get('https://fakestoreapi.com/products')

    productItems.value = [...response.data]
  } catch (error) {
    console.error('Failed to fetch products:', error)
  }
})

const getProductItems = computed(() => {
  let filtered = productItems.value

  // Filter by title
  const searchTerm = props.filterTitle?.toLowerCase().trim()
  if (searchTerm) {
    filtered = filtered.filter((item) =>
      item.title.toLowerCase().includes(searchTerm)
    )
  }

  // Filter by price from
  if (props.filterPriceFrom > 0) {
    filtered = filtered.filter((item) => item.price >= props.filterPriceFrom)
  }

  // Filter by price to
  if (props.filterPriceTo > 0) {
    filtered = filtered.filter((item) => item.price <= props.filterPriceTo)
  }

  return filtered
})
</script>

<template>
  <div class="fixed-grid has-4-cols">
    <div class="grid">
      <ProductItem
        v-for="productItem in getProductItems"
        :key="productItem.id"
        :title="productItem.title"
        :category="productItem.category"
        :price="productItem.price"
        :discount="props.discount"
      />
    </div>
  </div>
</template>

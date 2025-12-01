<script setup lang="ts">
import { productItems } from '@/data/productItems.ts';
import ProductItem from './ProductItem.vue';
const discount = 10
</script>

<template>
  <ProductItem 
    v-for="productItem in productItems" 
    :key="productItem.id" 
    :title="productItem.title"
    :category="productItem.category"
    :price="productItem.price"
    :discount="discount"
  />
</template>

<script setup lang="ts">
import {type PropType} from 'vue';
import type {ProductItemInterfaces} from '@/interfaces/productItemInterfaces';
import type {ProductCartInterfaces} from '@/interfaces/productCartInterfaces';
import ProductItem from './ProductItem.vue';

const props = defineProps({
  productItems: {
    type: Array as PropType<ProductItemInterfaces[]>,
    required: true,
  },
  addProductToCart: {
    type: Function as PropType<(data: ProductCartInterfaces) => void>,
    required: true,
  },
  discount: {
    type: Number,
    default: 0
  }
})
</script>

<template>
  <div class="fixed-grid has-4-cols">
    <div class="grid">
      <ProductItem
        v-for="productItem in props.productItems"
        :key="productItem.id"
        :id="productItem.id"
        :title="productItem.title"
        :category="productItem.category"
        :price="productItem.price"
        :discount="props.discount"
        @add-product-to-cart="props.addProductToCart"
      />
    </div>
  </div>
</template>

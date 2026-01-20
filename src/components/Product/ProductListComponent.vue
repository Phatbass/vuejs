<script setup lang="ts">
import {type PropType} from 'vue';
import type {ProductItemInterfaces} from '@/interfaces/productItemInterfaces';
import ProductListItem from "@/components/Product/ProductListItemComponent.vue";

const props = defineProps({
  productItems: {
    type: Array as PropType<ProductItemInterfaces[]>,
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
      <ProductListItem
        v-for="productItem in props.productItems"
        :key="productItem.id"
        :id="productItem.id"
        :title="productItem.title"
        :image="productItem.image"
        :category="productItem.category"
        :price="productItem.price"
        :discount="props.discount"
      />
    </div>
  </div>
</template>

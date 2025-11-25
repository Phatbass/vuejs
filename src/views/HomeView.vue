<script setup lang="ts">
import {ref} from 'vue';
import ProductList from "@/components/Product/ProductList.vue";

const showProducts = ref(false);
const showProductsHandler = () => {
  showProducts.value = !showProducts.value
}
</script>

<template>
  <main>
    <h2>Products</h2>
    <button @click="showProductsHandler">{{ showProducts ? 'Hide' : 'Show' }} products</button>
    <div v-if="showProducts">
      <ProductList/>
    </div>
  </main>
</template>

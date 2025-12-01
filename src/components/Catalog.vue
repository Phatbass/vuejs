<script setup lang="ts">
import { ref, computed } from 'vue';
import ProductList from '@/components/Product/ProductList.vue';
import CartForm from "@/components/Form/CartForm.vue";
import TextField from "@/components/Fields/TextField.vue";
import AddProductForm from "@/components/Form/AddProductForm.vue";

const showModal = ref(false)
const searchText = ref('');
const priceFrom = ref('');
const priceTo = ref('');

const priceFromNumber = computed(() => {
  const num = Number(priceFrom.value);
  return isNaN(num) ? 0 : num;
});

const priceToNumber = computed(() => {
  const num = Number(priceTo.value);
  return isNaN(num) ? 0 : num;
});

const showModalHandler = () => {
  showModal.value = true
}

const closeModalHandler = () => {
  showModal.value = false
}

const addProductHandler = () => {
  closeModalHandler()
}
</script>

<template>
  <div class="fixed-grid has-4-cols">
    <div class="grid">
      <div class="cell is-col-span-3">
        <h1 class="title">Catalog</h1>
      </div>
      <div class="cell has-text-right">
        <button @click="showModalHandler" class="button">Add product</button>
      </div>
    </div>
  </div>
  <div v-bind:class="{ 'is-active': showModal }" class="modal">
    <div class="modal-background"></div>
    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">Modal title</p>
        <button class="delete" aria-label="close" @click="closeModalHandler"></button>
      </header>
      <section class="modal-card-body">
        <AddProductForm

        />
      </section>
      <footer class="modal-card-foot">
        <div class="buttons">
          <button class="button is-success" @click="addProductHandler">Save changes</button>
          <button class="button" @click="closeModalHandler">Cancel</button>
        </div>
      </footer>
    </div>
  </div>
  <div class="fixed-grid has-4-cols">
    <div class="grid">
      <div class="cell is-col-span-2">
          <TextField
            label="Search"
            placeholder="Try to find something interesting"
            help="You can find some products by title or price"
            v-model="searchText"
          />
      </div>
      <div class="cell">
        <TextField
            label="Price from"
            placeholder="Price"
            v-model="priceFrom"
          />
      </div>
      <div class="cell">
        <TextField
            label="Price to"
            placeholder="Price"
            v-model="priceTo"
          />
      </div>
    </div>
  </div>

  <ProductList 
    :filterTitle="searchText"
    :filterPriceFrom="priceFromNumber"
    :filterPriceTo="priceToNumber"
    :discount="10"
  />

  <CartForm />
  
</template>

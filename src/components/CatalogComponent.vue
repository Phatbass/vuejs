<script setup lang="ts">
import {ref, onMounted, computed} from 'vue'
import type {ProductItemInterfaces} from '@/interfaces/productItemInterfaces'
import ProductList from '@/components/Product/ProductListComponent.vue'
import TextField from "@/components/Fields/TextField.vue"
import AddProductForm from "@/components/Form/AddProductForm.vue"
import {useProductStore} from '@/stores/productStore'
import {loadProducts} from '@/services/productService'
import {useUserStore} from "@/stores/userStore.ts";

const productStore = useProductStore()
productStore.loadFromStorage()

const userStore = useUserStore()
const discount = userStore.getDiscount

const showModal = ref<boolean>(false)
const searchText = ref<string>('')
const priceFrom = ref<string>('')
const priceTo = ref<string>('')
const addProductFormRef = ref<InstanceType<typeof AddProductForm> | null>(null)

onMounted(async (): Promise<void> => {
  await loadProducts()
})

const priceFromNumber = computed<number>(() => {
  const num = Number(priceFrom.value)
  return isNaN(num) ? 0 : num
})

const priceToNumber = computed<number>(() => {
  const num = Number(priceTo.value)
  return isNaN(num) ? 0 : num
})

const getProductItems = computed<ProductItemInterfaces[]>(() => {
  let filtered = productStore.productItems

  // Filter by title
  const searchTerm = searchText.value?.toLowerCase().trim()
  if (searchTerm) {
    filtered = filtered.filter((product) =>
      product.title.toLowerCase().includes(searchTerm)
    )
  }

  // Filter by price from
  if (priceFromNumber.value > 0) {
    filtered = filtered.filter((product) => product.price >= priceFromNumber.value)
  }

  // Filter by price to
  if (priceToNumber.value > 0) {
    filtered = filtered.filter((product) => product.price <= priceToNumber.value)
  }

  return filtered
})

const showModalHandler = (): void => {
  showModal.value = true
}

const closeModalHandler = (): void => {
  showModal.value = false
}

const addProductHandler = (): void => {
  if (addProductFormRef.value) {
    addProductFormRef.value.submitFormHandler()
  }
}

const addProductFormSubmitHandler = (data: ProductItemInterfaces): void => {
  let id = 0;

  if (productStore.productItems.length) {
    productStore.productItems.forEach(productItem => {
      if (productItem.id > id) {
        id = productItem.id;
      }
    });
  }

  id++;

  productStore.addProduct({
    id: id,
    title: data.title,
    price: data.price,
    description: data.description,
    category: data.category,
    image: data.image
  })

  closeModalHandler()
}

const addProductFormCancelHandler = (): void => {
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
          ref="addProductFormRef"
          @submit-form="addProductFormSubmitHandler"
          @cancel-form="addProductFormCancelHandler"
        />
      </section>
      <footer class="modal-card-foot">
        <div class="buttons">
          <button class="button is-success" @click="addProductHandler">Save changes</button>
          <button class="button" @click="addProductFormCancelHandler">Cancel</button>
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
    :product-items="getProductItems"
    :discount="discount"
  />
</template>

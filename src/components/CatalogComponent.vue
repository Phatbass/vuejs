<script setup lang="ts">
import {ref, onMounted, computed} from 'vue'
import axios from 'axios'
import type {ProductItemInterfaces} from '@/interfaces/productItemInterfaces'
import type {ProductCartInterfaces} from '@/interfaces/productCartInterfaces'
import ProductList from '@/components/Product/ProductList.vue'
import CartForm from "@/components/Form/CartForm.vue"
import TextField from "@/components/Fields/TextField.vue"
import AddProductForm from "@/components/Form/AddProductForm.vue"

const productItems = ref<ProductItemInterfaces[]>([])
const showModal = ref(false)
const searchText = ref('')
const priceFrom = ref('')
const priceTo = ref('')
const addProductFormRef = ref<InstanceType<typeof AddProductForm> | null>(null)
const cartProducts = ref<ProductCartInterfaces[]>([])

const props = defineProps({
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

const priceFromNumber = computed(() => {
  const num = Number(priceFrom.value)
  return isNaN(num) ? 0 : num
})

const priceToNumber = computed(() => {
  const num = Number(priceTo.value)
  return isNaN(num) ? 0 : num
})

const getProductItems = computed(() => {
  let filtered = productItems.value

  // Filter by title
  const searchTerm = searchText.value?.toLowerCase().trim()
  if (searchTerm) {
    filtered = filtered.filter((item) =>
      item.title.toLowerCase().includes(searchTerm)
    )
  }

  // Filter by price from
  if (priceFromNumber.value > 0) {
    filtered = filtered.filter((item) => item.price >= priceFromNumber.value)
  }

  // Filter by price to
  if (priceToNumber.value > 0) {
    filtered = filtered.filter((item) => item.price <= priceToNumber.value)
  }

  return filtered
})

const showModalHandler = () => {
  showModal.value = true
}

const closeModalHandler = () => {
  showModal.value = false
}

const addProductHandler = () => {
  if (addProductFormRef.value) {
    addProductFormRef.value.submitFormHandler()
  }
}

const addProductFormSubmitHandler = (data: ProductItemInterfaces) => {
  let id = 0;

  if (productItems.value.length) {
    productItems.value.forEach(productItem => {
      if (productItem.id > id) {
        id = productItem.id;
      }
    });
  }

  id++;

  productItems.value.push({
    id: id,
    title: data.title,
    price: data.price,
    description: data.description,
    category: data.category,
    image: data.image
  })

  closeModalHandler()
}

const addProductFormCancelHandler = () => {
  closeModalHandler()
}

const addProductToCart = (data: ProductCartInterfaces) => {
  const existing = cartProducts.value.find((item) => item.id === data.id)
  if (!existing) {
    cartProducts.value.push(data)
  } else {
    // Replace the existing product in cart with the new data
    Object.assign(existing, data)
  }

  cartProducts.value = cartProducts.value.filter((item) => item.count > 0)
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
    :add-product-to-cart="addProductToCart"
    :discount="props.discount"
  />

  <CartForm
    :cart-products="cartProducts"
  />

</template>

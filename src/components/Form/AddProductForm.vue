<script setup lang="ts">
import {ref} from 'vue'
import {useVuelidate} from '@vuelidate/core'
import {required, numeric} from '@vuelidate/validators'
import type {ProductItemInterfaces} from "@/interfaces/productItemInterfaces.ts";

const title = ref<string>('')
const price = ref<number | string>('')
const description = ref<string>('')
const category = ref<string>('')
const image = ref<string>('')

const rules = {
  title: {required},
  price: {required, numeric},
  description: {required},
  category: {required}
}

const v$ = useVuelidate(rules, {title, price, description, category, image})

const emit = defineEmits<{
  submitForm: [data: ProductItemInterfaces]
  cancelForm: []
}>()

const clearForm = (): void => {
  title.value = ''
  price.value = ''
  description.value = ''
  category.value = ''
  image.value = ''
  v$.value.$reset()
}

const submitFormHandler = async (): Promise<void> => {
  const isFormValid = await v$.value.$validate()

  if (!isFormValid) {
    return
  }

  let priceNum = Number(price.value)
  priceNum =  isNaN(priceNum) ? 0 : priceNum

  emit('submitForm', {
    id: 0,
    title: title.value,
    price: priceNum,
    description: description.value,
    category: category.value,
    image: image.value
  })

  clearForm()
}

const cancelFormHandler = (): void => {
  clearForm()
  emit('cancelForm')
}

defineExpose({
  submitFormHandler,
  cancelFormHandler
})
</script>

<template>
  <div class="field">
    <label class="label">Title</label>
    <div class="control">
      <input
        class="input"
        :class="{ 'is-danger': v$.title.$error, 'is-success': title && !v$.title.$error }"
        type="text"
        placeholder="Enter product title"
        v-model="title"
        @blur="v$.title.$touch"
      >
    </div>
    <p v-if="v$.title.$error" class="help is-danger">
      <span v-if="v$.title.required.$invalid">Title is required</span>
    </p>
    <p v-else-if="title && !v$.title.$error" class="help is-success">Title is valid</p>
  </div>

  <div class="field">
    <label class="label">Price</label>
    <div class="control">
      <input
        class="input"
        :class="{ 'is-danger': v$.price.$error, 'is-success': price && !v$.price.$error }"
        type="number"
        step="0.01"
        placeholder="Enter price"
        v-model.number="price"
        @blur="v$.price.$touch"
      >
    </div>
    <p v-if="v$.price.$error" class="help is-danger">
      <span v-if="v$.price.required.$invalid">Price is required</span>
      <span v-else-if="v$.price.numeric.$invalid">Price must be a valid number</span>
    </p>
    <p v-else-if="price && !v$.price.$error" class="help is-success">Price is valid</p>
  </div>

  <div class="field">
    <label class="label">Description</label>
    <div class="control">
      <textarea
        class="textarea"
        :class="{ 'is-danger': v$.description.$error, 'is-success': description && !v$.description.$error }"
        placeholder="Enter product description"
        v-model="description"
        @blur="v$.description.$touch"
      ></textarea>
    </div>
    <p v-if="v$.description.$error" class="help is-danger">
      <span v-if="v$.description.required.$invalid">Description is required</span>
    </p>
    <p v-else-if="description && !v$.description.$error" class="help is-success">Description is valid</p>
  </div>

  <div class="field">
    <label class="label">Category</label>
    <div class="control">
      <input
        class="input"
        :class="{ 'is-danger': v$.category.$error, 'is-success': category && !v$.category.$error }"
        type="text"
        placeholder="Enter category"
        v-model="category"
        @blur="v$.category.$touch"
      >
    </div>
    <p v-if="v$.category.$error" class="help is-danger">
      <span v-if="v$.category.required.$invalid">Category is required</span>
    </p>
    <p v-else-if="category && !v$.category.$error" class="help is-success">Category is valid</p>
  </div>

  <div class="field">
    <label class="label">Image URL</label>
    <div class="control">
      <input
        class="input"
        type="url"
        placeholder="Enter image URL"
        v-model="image"
      >
    </div>
  </div>
</template>

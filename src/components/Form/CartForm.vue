<script setup lang="ts">
import {ref, type PropType, onMounted} from 'vue'
import {useVuelidate} from '@vuelidate/core'
import {required, email} from '@vuelidate/validators'
import axios from 'axios'
import type {ProductCartInterfaces} from '@/interfaces/productCartInterfaces'
import {useUserStore} from '@/stores/userStore'

const props = defineProps({
  cartProducts: {
    type: Array as PropType<ProductCartInterfaces[]>,
    required: true,
  }
})

const userStore = useUserStore()
const countries: string[] = ['Russia', 'Belarus', 'Kazakhstan']

// Cart form
const username = ref<string>('')
const emailValue = ref<string>('')
const country = ref<string|undefined>(countries[0])
const termsAccepted = ref<boolean>(false)
const isSubmitting = ref<boolean>(false)
const submitError = ref<string>('')
const submitSuccess = ref<boolean>(false)

onMounted((): void => {
  if (userStore.isAuthenticated) {
    username.value = userStore.getUsername || ''
  }
})

const mustBeAccepted = (value: boolean): boolean => value

const rules = {
  username: {required},
  emailValue: {required, email},
  termsAccepted: {mustBeAccepted}
}

const v$ = useVuelidate(rules, {username, emailValue, termsAccepted})

const clearForm = (): void => {
  username.value = ''
  emailValue.value = ''
  country.value = countries[0]
  termsAccepted.value = false
  v$.value.$reset()
  submitSuccess.value = false
}

const handleSubmit = async (): Promise<void> => {
  submitError.value = ''
  submitSuccess.value = false

  const isFormValid = await v$.value.$validate()

  if (props.cartProducts.length === 0) {
    submitError.value = 'Cart is empty'
    return
  }

  if (!isFormValid) {
    return
  }

  isSubmitting.value = true

  try {
    const response = await axios.post('https://httpbin.org/post', {
      cartProducts: props.cartProducts,
      username: username.value,
      email: emailValue.value,
      country: country.value,
      termsAccepted: termsAccepted.value
    })

    submitSuccess.value = true

    console.log('Form submitted successfully:', response.data)

    clearForm()
  } catch (error) {
    submitError.value = error instanceof Error ? error.message : 'Failed to submit form'
    console.error('Error submitting form:', error)
  } finally {
    isSubmitting.value = false
  }
}

const handleCancel = (): void => {
  clearForm()
  submitError.value = ''
}
</script>

<template>
  <div class="field">
    <label class="label">Username</label>
    <div class="control">
      <input
        class="input"
        :class="{ 'is-danger': v$.username.$error, 'is-success': username && !v$.username.$error }"
        type="text"
        placeholder="Enter username"
        v-model="username"
        :disabled="isSubmitting"
        @blur="v$.username.$touch"
      >
    </div>
    <p v-if="v$.username.$error" class="help is-danger">
      <span v-if="v$.username.required.$invalid">Username is required</span>
    </p>
    <p v-else-if="username && !v$.username.$error" class="help is-success">This username is available</p>
  </div>

  <div class="field">
    <label class="label">Email</label>
    <div class="control">
      <input
        class="input"
        :class="{ 'is-danger': v$.emailValue.$error, 'is-success': emailValue && !v$.emailValue.$error }"
        type="email"
        placeholder="Enter email"
        :disabled="isSubmitting"
        v-model="emailValue"
        @blur="v$.emailValue.$touch"
      >
    </div>
    <p v-if="v$.emailValue.$error" class="help is-danger">
      <span v-if="v$.emailValue.required.$invalid">Email is required</span>
      <span v-else-if="v$.emailValue.email.$invalid">This email is invalid</span>
    </p>
    <p v-else-if="emailValue && !v$.emailValue.$error" class="help is-success">This email is valid</p>
  </div>

  <div class="field">
    <label class="label">Country</label>
    <div class="control">
      <div class="select">
        <select v-model="country" :disabled="isSubmitting">
          <option v-for="country in countries" :key="country">{{ country }}</option>
        </select>
      </div>
    </div>
  </div>

  <div class="field">
    <label class="label">Terms</label>
    <div class="control">
      <label class="checkbox" :class="{ 'has-text-danger': v$.termsAccepted.$error }">
        <input
          type="checkbox"
          v-model="termsAccepted"
          :disabled="isSubmitting"
          @change="v$.termsAccepted.$touch"
        />
        I agree to the <a href="#">terms and conditions</a>
      </label>
    </div>
    <p v-if="v$.termsAccepted.$error" class="help is-danger">
      You must agree to the terms and conditions
    </p>
  </div>

  <div v-if="submitError" class="field">
    <div class="notification is-danger">
      <p>{{ submitError }}</p>
    </div>
  </div>

  <div v-if="submitSuccess" class="field">
    <div class="notification is-success">
      <p>Form submitted successfully!</p>
    </div>
  </div>

  <div class="field is-grouped">
    <div class="control">
      <button
        class="button is-link"
        :class="{ 'is-loading': isSubmitting }"
        :disabled="isSubmitting"
        @click.prevent="handleSubmit"
      >
        Submit
      </button>
    </div>
    <div class="control">
      <button
        class="button is-link is-light"
        :disabled="isSubmitting"
        @click.prevent="handleCancel"
      >
        Cancel
      </button>
    </div>
  </div>
</template>

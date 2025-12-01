<script setup lang="ts">
import {ref} from 'vue'
import {useVuelidate} from '@vuelidate/core'
import {required, email} from '@vuelidate/validators'

const username = ref('')
const emailValue = ref('')
const termsAccepted = ref(false)
const mustBeAccepted = (value: boolean) => value

const rules = {
  username: {required},
  emailValue: {required, email},
  termsAccepted: {mustBeAccepted}
}

const v$ = useVuelidate(rules, {username, emailValue, termsAccepted})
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
    <label class="label">Terms</label>
    <div class="control">
      <label class="checkbox" :class="{ 'has-text-danger': v$.termsAccepted.$error }">
        <input
          type="checkbox"
          v-model="termsAccepted"
          @change="v$.termsAccepted.$touch"
        />
        I agree to the <a href="#">terms and conditions</a>
      </label>
    </div>
    <p v-if="v$.termsAccepted.$error" class="help is-danger">
      You must agree to the terms and conditions
    </p>
  </div>

  <div class="field">
    <label class="label">Country</label>
    <div class="control">
      <div class="select">
        <select>
          <option>Russia</option>
          <option>Belarus</option>
          <option>Kazakhstan</option>
        </select>
      </div>
    </div>
  </div>

  <div class="field is-grouped">
    <div class="control">
      <button class="button is-link" @click.prevent="v$.$validate()">Submit</button>
    </div>
    <div class="control">
      <button class="button is-link is-light" @click.prevent="username = ''; emailValue = ''; termsAccepted = false; v$.$reset()">Cancel</button>
    </div>
  </div>
</template>

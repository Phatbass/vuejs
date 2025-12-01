<script setup lang="ts">
import {ref} from 'vue'
import {useVuelidate} from '@vuelidate/core'
import {required, email} from '@vuelidate/validators'

const title = ref('')
const emailValue = ref('')
const termsAccepted = ref(false)
const mustBeAccepted = (value: boolean) => value

const rules = {
  title: {required},
  emailValue: {required, email},
  termsAccepted: {mustBeAccepted}
}

const v$ = useVuelidate(rules, {title, emailValue, termsAccepted})
</script>

<template>
  <div class="field">
    <label class="label">Title</label>
    <div class="control">
      <input
        class="input"
        :class="{ 'is-danger': v$.title.$error, 'is-success': title && !v$.title.$error }"
        type="text"
        placeholder="Enter title"
        v-model="title"
        @blur="v$.title.$touch"
      >
    </div>
    <p v-if="v$.title.$error" class="help is-danger">
      <span v-if="v$.title.required.$invalid">Title is required</span>
    </p>
    <p v-else-if="title && !v$.title.$error" class="help is-success">This title is available</p>
  </div>

  <div class="field is-grouped">
    <div class="control">
      <button class="button is-link" @click.prevent="v$.$validate()">Submit</button>
    </div>
    <div class="control">
      <button class="button is-link is-light" @click.prevent="title = ''; emailValue = ''; termsAccepted = false; v$.$reset()">Cancel</button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string;
  placeholder?: string;
  label?: string;
  help?: string;
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>()
</script>

<template>
  <div class="field">
    <label v-if="label" class="label">{{ label }}</label>
    <div class="control">
      <input
        class="input"
        type="text"
        :placeholder="placeholder"
        :value="modelValue"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
    </div>
    <p v-if="help" class="help">{{ help }}</p>
  </div>
</template>

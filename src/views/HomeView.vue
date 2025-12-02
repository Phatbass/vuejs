<script setup lang="ts">
import CatalogComponent from "@/components/CatalogComponent.vue";

const discount = 10
</script>

<template>
  <CatalogComponent
    :discount="discount"
  />
</template>

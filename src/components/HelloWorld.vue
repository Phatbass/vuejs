<script setup lang="ts">
defineProps<{
  msg: string
}>()

import { websitesItems } from '../data/websitesItems';
import { colors } from '../data/colors';
import { ref } from 'vue';

const showWebsitesLinks = ref(false);
const color = colors[Math.floor(Math.random() * colors.length)];
</script>

<template>
  <div class="greetings">
    <h1>{{ msg }}</h1>
    <div v-if="websitesItems.length > 0">
      <p class="websites-links-toggle">
        <span v-on:click="showWebsitesLinks = !showWebsitesLinks">
          {{ showWebsitesLinks ? 'Hide website links' : 'Show website links' }}
        </span>
      </p>
      <ul v-show="showWebsitesLinks">
        <li v-for="websitesItem in websitesItems" v-bind:key="websitesItem.id">
          <span v-html="websitesItem.html"></span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.websites-links-toggle {
  margin-bottom: 25px;
}

.websites-links-toggle span {
  cursor: pointer;
}

h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
  color: v-bind(color);
}

h3 {
  font-size: 1.2rem;
}

.greetings h1,
.greetings h3 {
  text-align: center;
}

@media (min-width: 1024px) {
  .greetings h1,
  .greetings h3 {
    text-align: left;
  }
}
</style>

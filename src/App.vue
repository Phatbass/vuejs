<script setup lang="ts">
import {RouterLink, RouterView} from 'vue-router'
</script>

<template>
  <header>
    <nav class="navbar" role="navigation" aria-label="main navigation">
      <div class="container">
        <div class="navbar-menu">
          <div class="navbar-start">
            <RouterLink class="navbar-item" to="/">Home</RouterLink>
            <RouterLink class="navbar-item" to="/about">About</RouterLink>
          </div>
        </div>
      </div>
    </nav>
  </header>
  <main class="container content mt-2">
    <div class="columns">
      <div class="column">
        <RouterView/>
      </div>
    </div>
  </main>
  <footer class="footer">
    <div class="content has-text-centered">
      <p>Footer</p>
    </div>
  </footer>
</template>

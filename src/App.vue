<script setup lang="ts">
import {RouterLink, RouterView} from 'vue-router'
import LoginForm from "@/components/Form/LoginForm.vue";
import {ref} from "vue";
import ChatComponent from "@/components/ChatComponent.vue";

const loginFormRef = ref<InstanceType<typeof LoginForm> | null>(null)

const navbarLinks = [
  { name: 'Home', to: '/' },
  { name: 'Cart', to: '/cart' },
  { name: 'About', to: '/about' },
];

const handleLoginSuccess = () => {

}

</script>

<template>
  <header>
    <nav class="navbar" role="navigation" aria-label="main navigation">
      <div class="container">
        <div class="navbar-menu">
          <div class="navbar-start">
            <RouterLink v-for="link in navbarLinks" :key="link.name" class="navbar-item" :to="link.to">{{ link.name }}</RouterLink>
          </div>
          <div class="navbar-end">
            <div class="navbar-item">
              <LoginForm ref="loginFormRef" @login-success="handleLoginSuccess" />
            </div>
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
      <ChatComponent />
    </div>
  </footer>
</template>

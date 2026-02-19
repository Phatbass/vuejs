<script setup lang="ts">
import {useWebSocket} from '@vueuse/core';
import {computed, onMounted, reactive, ref, watch} from 'vue';
import {useUserStore} from '@/stores/userStore';

interface ChatMessage {
  message: string;
  user: { name: string };
  date?: string;
}

const wsHost = import.meta.env.VITE_WS_URL
const {data, send} = useWebSocket(`ws://${wsHost}`)
const userStore = useUserStore()
const user = computed(() => ({
  name: userStore.getUsername ?? 'Guest'
}))
const message = ref<string>('')
const state = reactive<{ messages: ChatMessage[] }>({messages: []})
const isChatModalOpen = ref<boolean>(false)

async function updateMessages(): Promise<void> {
  state.messages = await (await fetch(`http://${wsHost}/messages`)).json()
}

watch(data, (newMessage): void => {
  if (newMessage) state.messages.push(JSON.parse(newMessage) as ChatMessage)
})

function postMessage(): void {
  if (!message.value) return
  send(
    JSON.stringify({message: message.value, user: user.value, date: new Date().toLocaleTimeString()})
  )
  message.value = ''
}

onMounted(async (): Promise<void> => {
  await updateMessages()
})
</script>

<template>
  <div class="modal" v-bind:class="{ 'is-active': isChatModalOpen }">
    <div class="modal-background"></div>
    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">Chat</p>
        <button class="delete" aria-label="close" @click="isChatModalOpen = false"></button>
      </header>
      <section class="modal-card-body">
        <div class="box">
          <article class="media" v-for="(message, index) in state.messages" :key="index">
            <figure class="media-left">
              <p class="image is-48x48">
                <img src="/images/avatar.png" class="is-rounded" alt="">
              </p>
            </figure>
            <div class="media-content">
              <div class="content">
                <p><strong>{{ message.user.name }}</strong> <small>{{ message.date }}</small></p>
                <div class="box is-light">{{ message.message }}</div>
              </div>
            </div>
          </article>
        </div>
        <div class="field is-grouped">
          <div class="control is-expanded">
            <input class="input" v-model="message" placeholder="Type a message"/>
          </div>
          <div class="control">
            <button class="button is-primary" @click="postMessage">send</button>
          </div>
        </div>
      </section>
      <footer class="modal-card-foot">
      </footer>
    </div>
  </div>
  <button class="button is-link mt-2" v-show="isChatModalOpen === false" @click="isChatModalOpen = true">Open Chat</button>
</template>

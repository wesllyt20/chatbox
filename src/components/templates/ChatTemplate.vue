<script setup>
import { ref } from 'vue'
import AppHeader from '../organisms/AppHeader.vue'
import AppFooter from '../organisms/AppFooter.vue'
import AppSidebar from '../organisms/AppSidebar.vue'
import TheFooter from '../organisms/TheFooter.vue'
import ChatMessages from '../organisms/ChatMessages.vue'
import ChatInput from '../molecules/ChatInput.vue'

defineProps({
  messages: { type: Array, default: () => [] },
  isLoading: { type: Boolean, default: false },
  hasMessages: { type: Boolean, default: false },
})

const emit = defineEmits(['send', 'clear-chat', 'suggestion-select'])

const sidebarOpen = ref(false)
</script>

<template>
  <div class="flex h-dvh bg-gray-50 overflow-hidden">
    <!-- Sidebar -->
    <AppSidebar :is-open="sidebarOpen" @close="sidebarOpen = false" />

    <!-- Main content area -->
    <div class="flex flex-1 flex-col min-w-0">
      <AppHeader
        @clear-chat="emit('clear-chat')"
        @toggle-sidebar="sidebarOpen = !sidebarOpen"
      />

      <ChatMessages
        :messages="messages"
        :is-loading="isLoading"
        :has-messages="hasMessages"
        class="flex-1 min-h-0"
        @suggestion-select="emit('suggestion-select', $event)"
      />

      <ChatInput
        :is-disabled="isLoading"
        @send="emit('send', $event)"
      />

      <AppFooter />
    </div>
  </div>

  <!-- Full-width institutional footer (below chat) -->
  <TheFooter />
</template>

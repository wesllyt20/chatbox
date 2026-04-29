<script setup>
import { useChatStore } from '../stores/chat.js'
import ChatTemplate from '../components/templates/ChatTemplate.vue'

const chatStore = useChatStore()

function handleSend(text) {
  chatStore.sendMessage(text)
}

function handleSuggestionSelect(suggestion) {
  chatStore.sendMessage(suggestion)
}

function handleClearChat() {
  chatStore.clearChat()
}
</script>

<template>
  <ChatTemplate
    :messages="chatStore.messages"
    :is-loading="chatStore.isLoading"
    :has-messages="chatStore.hasMessages"
    @send="handleSend"
    @suggestion-select="handleSuggestionSelect"
    @clear-chat="handleClearChat"
  />
</template>

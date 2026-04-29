import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { sendMessageToGemini } from '../services/gemini.js'

export const useChatStore = defineStore('chat', function chatStore() {
  const messages = ref([])
  const isLoading = ref(false)
  const hasError = ref(false)
  const errorMessage = ref('')

  const hasMessages = computed(function computeHasMessages() {
    return messages.value.length > 0
  })

  const lastMessage = computed(function computeLastMessage() {
    return messages.value[messages.value.length - 1] || null
  })

  function addMessage(role, content) {
    messages.value.push({
      id: crypto.randomUUID(),
      role,
      content,
      timestamp: new Date(),
    })
  }

  async function sendMessage(userText) {
    if (!userText.trim() || isLoading.value) return

    hasError.value = false
    errorMessage.value = ''
    addMessage('user', userText.trim())
    isLoading.value = true

    try {
      const history = messages.value.map(function mapMsg(m) {
        return { role: m.role, content: m.content }
      })
      const reply = await sendMessageToGemini(history)
      addMessage('assistant', reply)
    } catch (err) {
      hasError.value = true
      errorMessage.value = err.message
      addMessage('assistant', `Lo siento, ocurrió un error: ${err.message}`)
    } finally {
      isLoading.value = false
    }
  }

  function clearChat() {
    messages.value = []
    hasError.value = false
    errorMessage.value = ''
  }

  return {
    messages,
    isLoading,
    hasError,
    errorMessage,
    hasMessages,
    lastMessage,
    addMessage,
    sendMessage,
    clearChat,
  }
})

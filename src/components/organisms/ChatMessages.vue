<script setup>
import { ref, nextTick, watch } from 'vue'
import { useScroll } from '@vueuse/core'
import ChatBubble from '../molecules/ChatBubble.vue'
import WelcomePanel from '../molecules/WelcomePanel.vue'
import TypingIndicator from '../atoms/TypingIndicator.vue'

const props = defineProps({
  messages: {
    type: Array,
    default: () => [],
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  hasMessages: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['suggestion-select'])

const messagesContainer = ref(null)
const { arrivedState } = useScroll(messagesContainer)

function scrollToBottom() {
  nextTick(function doScroll() {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

watch(
  () => props.messages.length,
  function onMessagesChange() {
    scrollToBottom()
  },
)

watch(
  () => props.isLoading,
  function onLoadingChange(val) {
    if (val) scrollToBottom()
  },
)
</script>

<template>
  <div
    ref="messagesContainer"
    class="flex-1 overflow-y-auto scroll-smooth"
  >
    <WelcomePanel
      v-if="!hasMessages"
      @select="emit('suggestion-select', $event)"
    />

    <template v-else>
      <div class="py-4">
        <ChatBubble
          v-for="msg in messages"
          :key="msg.id"
          :role="msg.role"
          :content="msg.content"
          :timestamp="msg.timestamp"
        />
        <div v-if="isLoading" class="flex gap-3 px-4 py-3">
          <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0032ff]/10 text-[#0032ff]">
            <span class="text-xs font-bold">IA</span>
          </div>
          <div class="rounded-2xl rounded-bl-md bg-white border border-gray-100 shadow-sm px-4 py-2">
            <TypingIndicator />
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

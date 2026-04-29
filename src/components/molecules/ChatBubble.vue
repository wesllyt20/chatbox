<script setup>
import { computed } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import MarkdownRenderer from '../atoms/MarkdownRenderer.vue'

const props = defineProps({
  role: {
    type: String,
    required: true,
    validator: (v) => ['user', 'assistant'].includes(v),
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: null,
  },
})

const isUser = computed(() => props.role === 'user')

const formattedTime = computed(function computeTime() {
  if (!props.timestamp) return ''
  return new Intl.DateTimeFormat('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(props.timestamp)
})
</script>

<template>
  <div
    :class="[
      'flex gap-3 px-4 py-3',
      isUser ? 'flex-row-reverse' : 'flex-row',
    ]"
  >
    <!-- Avatar -->
    <div
      :class="[
        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
        isUser ? 'bg-[#0032ff] text-white' : 'bg-[#0032ff]/10 text-[#0032ff]',
      ]"
    >
      <BaseIcon :name="isUser ? 'user' : 'sparkle'" size="16" />
    </div>

    <!-- Bubble -->
    <div
      :class="[
        'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
        isUser
          ? 'bg-[#0032ff] text-white rounded-br-md'
          : 'bg-white text-gray-800 rounded-bl-md border border-gray-100 shadow-sm',
      ]"
    >
      <MarkdownRenderer v-if="!isUser" :content="content" />
      <p v-else class="whitespace-pre-wrap">{{ content }}</p>
      <span
        :class="[
          'mt-1 block text-[10px]',
          isUser ? 'text-blue-200 text-right' : 'text-gray-400',
        ]"
      >
        {{ formattedTime }}
      </span>
    </div>
  </div>
</template>

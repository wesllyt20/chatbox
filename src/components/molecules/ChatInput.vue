<script setup>
import { ref } from 'vue'
import BaseTextarea from '../atoms/BaseTextarea.vue'
import BaseButton from '../atoms/BaseButton.vue'
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps({
  isDisabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['send'])
const inputText = ref('')

function handleSend() {
  const text = inputText.value.trim()
  if (!text) return
  emit('send', text)
  inputText.value = ''
}
</script>

<template>
  <div class="flex items-end gap-2 p-3 border-t border-gray-200 bg-white">
    <BaseTextarea
      v-model="inputText"
      placeholder="Escribe tu pregunta sobre sismología, volcanes..."
      :is-disabled="isDisabled"
      class="flex-1"
      @submit="handleSend"
    />
    <BaseButton
      variant="primary"
      size="md"
      :is-disabled="isDisabled || !inputText.trim()"
      @click="handleSend"
    >
      <BaseIcon name="send" size="18" />
    </BaseButton>
  </div>
</template>

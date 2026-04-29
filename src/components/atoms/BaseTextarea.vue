<script setup>
const model = defineModel({ type: String, default: '' })

defineProps({
  placeholder: {
    type: String,
    default: '',
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['submit'])
</script>

<template>
  <textarea
    v-model="model"
    :placeholder="placeholder"
    :disabled="isDisabled"
    rows="1"
    :class="[
      'w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800',
      'placeholder:text-gray-400 focus:border-[#0032ff] focus:outline-none focus:ring-2 focus:ring-[#0032ff]/20',
      'disabled:bg-gray-50 disabled:cursor-not-allowed',
      'transition-colors duration-150',
    ]"
    @keydown.enter.exact.prevent="$emit('submit')"
    @input="$el.style.height = 'auto'; $el.style.height = Math.min($el.scrollHeight, 120) + 'px'"
  />
</template>

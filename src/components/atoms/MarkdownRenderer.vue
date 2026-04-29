<script setup>
import { computed } from 'vue'
import { marked } from 'marked'

const props = defineProps({
  content: {
    type: String,
    required: true,
  },
})

marked.setOptions({
  breaks: true,
  gfm: true,
})

const renderedHtml = computed(function computeRendered() {
  return marked.parse(props.content)
})
</script>

<template>
  <div class="prose prose-sm max-w-none text-inherit" v-html="renderedHtml" />
</template>

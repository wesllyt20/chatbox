<script setup>
import { defineAsyncComponent } from 'vue'

const RouterView = defineAsyncComponent(() =>
  import('vue-router').then((m) => m.RouterView)
)
</script>

<template>
  <Suspense>
    <template #default>
      <router-view />
    </template>
    <template #fallback>
      <div class="flex h-dvh items-center justify-center bg-white">
        <div class="flex flex-col items-center gap-3">
          <div class="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
          <p class="text-sm text-gray-500">Cargando...</p>
        </div>
      </div>
    </template>
  </Suspense>
</template>

<script setup>
import BaseIcon from '../atoms/BaseIcon.vue'
import BaseButton from '../atoms/BaseButton.vue'

const emit = defineEmits(['clear-chat', 'toggle-sidebar'])
</script>

<template>
  <header class="relative overflow-hidden">
    <!-- Gradient background with blur effect -->
    <div class="absolute inset-0 bg-linear-to-r from-[#001a80] via-[#0032ff] to-[#0050ff]"></div>
    <div class="absolute inset-0 backdrop-blur-sm bg-[#0032ff]/10"></div>
    <!-- Decorative floating orbs -->
    <div class="absolute -top-6 -left-6 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
    <div class="absolute -bottom-4 right-20 w-24 h-24 bg-cyan-400/10 rounded-full blur-2xl"></div>
    <div class="absolute top-2 right-1/3 w-16 h-16 bg-indigo-300/10 rounded-full blur-xl"></div>

    <!-- Content -->
    <div class="relative z-10 px-4 py-3 flex items-center justify-between gap-4">
      <!-- Left: hamburger (mobile) + logos -->
      <div class="flex items-center gap-3">
        <button
          class="lg:hidden flex items-center justify-center h-9 w-9 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          @click="emit('toggle-sidebar')"
        >
          <BaseIcon name="menu" size="18" />
        </button>

        <a href="https://www.gob.pe/igp" target="_blank" rel="noopener" class="shrink-0">
          <img src="/logos/dark-minam.webp" alt="Ministerio del Ambiente" class="h-7 sm:h-9 object-contain" loading="eager" />
        </a>
        <div class="w-px h-7 bg-white/20 hidden sm:block"></div>
        <a href="https://www.igp.gob.pe/institucional/" target="_blank" rel="noopener" class="shrink-0 hidden sm:block">
          <img src="/logos/dark-igp.webp" alt="IGP" class="h-7 sm:h-9 object-contain" loading="eager" />
        </a>
      </div>

      <!-- Right: AI identity + status -->
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2">
          <BaseButton variant="ghost" size="sm" class="text-white/70! hover:text-white! hover:bg-white/10!" @click="emit('clear-chat')">
            <BaseIcon name="trash" size="16" />
          </BaseButton>
          <span class="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[11px] font-medium text-white/90">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
            </span>
            IA Activa
          </span>
        </div>
        <div class="w-px h-8 bg-white/20"></div>
        <div class="text-right">
          <h1 class="text-sm sm:text-base font-bold text-white leading-tight">
            SismoBot <span class="text-cyan-300 text-xs">IA</span>
          </h1>
          <p class="text-[10px] sm:text-[11px] text-white/50">Instituto Geofísico del Perú</p>
        </div>
        <div class="flex items-center justify-center h-9 w-9 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 shrink-0">
          <BaseIcon name="sparkle" size="18" class="text-cyan-300" />
        </div>
      </div>
    </div>
  </header>
</template>

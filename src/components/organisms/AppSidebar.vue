<script setup>
import { ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const showMore = ref(false)

const mainServices = [
  { name: 'CENSIS — Sismología', desc: 'Centro Sismológico Nacional', url: 'https://censis.igp.gob.pe/', icon: 'earthquake', active: true },
  { name: 'CENVUL — Vulcanología', desc: 'Centro Vulcanológico Nacional', url: 'https://cenvul.igp.gob.pe/', icon: 'volcano' },
  { name: 'PerúSísmico', desc: 'Monitoreo sísmico en tiempo real', url: 'https://perusismico.igp.gob.pe/', icon: 'globe' },
]

const moreServices = [
  { name: 'OSIRI — Op. Sísmico Virtual', desc: 'Asistente sísmico automatizado', url: 'https://perusismico.igp.gob.pe/osiri/', icon: 'bot' },
  { name: 'Ciencia Climática', desc: 'Investigación del clima', url: 'https://cienciaclimatica.igp.gob.pe/', icon: 'cloud' },
  { name: 'Lahares y Huaicos', desc: 'Gestión de riesgo de desastres', url: 'https://grd.igp.gob.pe/lahares-huaicos/', icon: 'alert' },
  { name: 'SASPE', desc: 'Alerta sísmica del Perú', url: 'https://www.igp.gob.pe/servicios/saspe/', icon: 'alert' },
  { name: 'ACELDAT Perú', desc: 'Acelerógrafos del Perú', url: 'https://www.igp.gob.pe/servicios/aceldat-peru/', icon: 'earthquake' },
  { name: 'Repositorio IGP', desc: 'Publicaciones científicas', url: 'https://repositorio.igp.gob.pe/home', icon: 'info' },
  { name: 'Datos Espaciales', desc: 'Infraestructura IDE', url: 'https://www.igp.gob.pe/servicios/infraestructura-de-datos-espaciales/', icon: 'globe' },
]

const programs = [
  { name: 'Ciencias de la Tierra Sólida', url: 'https://perusismico.igp.gob.pe/cts' },
  { name: 'Ciencias Geoambientales', url: 'https://perusismico.igp.gob.pe/cg' },
  { name: 'Atmósfera, Hidrósfera y CC', url: 'https://perusismico.igp.gob.pe/cahcc' },
]
</script>

<template>
  <!-- Mobile overlay -->
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/50 z-40 lg:hidden"
    @click="emit('close')"
  ></div>

  <!-- Sidebar -->
  <aside
    :class="[
      'fixed lg:static inset-y-0 left-0 z-50 w-72 flex flex-col bg-[#1a2332] text-white transition-transform duration-300 lg:transition-none',
      isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
    ]"
  >
    <!-- Profile area -->
    <div class="flex flex-col items-center px-4 pt-6 pb-4">
      <div class="relative">
        <img
          src="/images/iaphoto.png"
          alt="Avatar IA"
          class="h-36 w-36 rounded-full object-cover bg-[#0032ff]/10 shadow-lg shadow-[#0032ff]/30 border-2 border-white"
          loading="eager"
        />
      </div>
      <h2 class="mt-3 text-base font-bold tracking-wide">SismoBot</h2>
      <p class="text-xs text-cyan-400">Asistente IA — IGP</p>
    </div>

    <!-- Scrollable content -->
    <div class="flex-1 overflow-y-auto px-3 pb-4 sidebar-scroll">
      <!-- Services section -->
      <div class="mb-4">
        <h3 class="flex items-center gap-2 px-2 mb-2 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
          <BaseIcon name="menu" size="12" />
          Servicios IGP
        </h3>

        <!-- Main services -->
        <div class="space-y-1">
          <a
            v-for="service in mainServices"
            :key="service.url"
            :href="service.url"
            target="_blank"
            rel="noopener"
            :class="[
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all group',
              service.active
                ? 'bg-[#0032ff]/20 border border-[#0032ff]/40 text-white'
                : 'hover:bg-white/5 text-gray-300 hover:text-white',
            ]"
          >
            <div :class="[
              'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
              service.active ? 'bg-[#0032ff] text-white' : 'bg-white/10 text-gray-400 group-hover:text-white',
            ]">
              <BaseIcon :name="service.icon" size="14" />
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-xs font-semibold truncate">{{ service.name }}</p>
              <p class="text-[10px] text-gray-400 truncate">{{ service.desc }}</p>
            </div>
            <BaseIcon name="external" size="12" class="shrink-0 text-gray-500 group-hover:text-gray-300" />
          </a>
        </div>

        <!-- More services (expandable) -->
        <button
          class="flex items-center justify-center gap-1 w-full mt-2 py-1.5 text-[11px] text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
          @click="showMore = !showMore"
        >
          {{ showMore ? 'Ver menos' : 'Ver más servicios' }}
          <BaseIcon :name="showMore ? 'chevron-up' : 'chevron-down'" size="12" />
        </button>

        <transition
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-[500px]"
          leave-active-class="transition-all duration-150 ease-in"
          leave-from-class="opacity-100 max-h-[500px]"
          leave-to-class="opacity-0 max-h-0"
        >
          <div v-if="showMore" class="space-y-1 overflow-hidden mt-1">
            <a
              v-for="service in moreServices"
              :key="service.url"
              :href="service.url"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-white/5 text-gray-300 hover:text-white transition-all group"
            >
              <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gray-400 group-hover:text-white">
                <BaseIcon :name="service.icon" size="13" />
              </div>
              <div class="min-w-0 flex-1">
                <p class="text-xs font-medium truncate">{{ service.name }}</p>
                <p class="text-[10px] text-gray-500 truncate">{{ service.desc }}</p>
              </div>
              <BaseIcon name="external" size="11" class="shrink-0 text-gray-600" />
            </a>
          </div>
        </transition>
      </div>

      <!-- Programs -->
      <div class="mb-4">
        <h3 class="flex items-center gap-2 px-2 mb-2 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
          <BaseIcon name="globe" size="12" />
          Programas de Investigación
        </h3>
        <div class="space-y-1">
          <a
            v-for="prog in programs"
            :key="prog.url"
            :href="prog.url"
            target="_blank"
            rel="noopener"
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <span class="text-gray-600">›</span>
            {{ prog.name }}
          </a>
        </div>
      </div>

      <!-- Videogame promo -->
      <div class="mb-4">
        <a
          href="https://www.igp.gob.pe/institucional/aplicaciones/videojuegos/tres-amigos-y-el-terremotito"
          target="_blank"
          rel="noopener"
          class="block rounded-xl bg-linear-to-br from-[#0032ff]/20 to-purple-500/20 border border-[#0032ff]/30 p-3 hover:border-[#0032ff]/50 transition-all group"
        >
          <div class="flex items-center gap-2 mb-1">
            <span class="text-base">🎮</span>
            <p class="text-xs font-bold text-white">¡Juega y aprende!</p>
          </div>
          <p class="text-[10px] text-gray-400 leading-relaxed">
            Tres Amigos y el Terremotito — Aprende sobre sismos jugando.
          </p>
        </a>
      </div>

      <!-- Quick stats -->
      <div class="grid grid-cols-2 gap-2 mb-4">
        <div class="rounded-lg bg-white/5 border border-white/10 p-3">
          <p class="text-[10px] text-gray-400 flex items-center gap-1">
            <BaseIcon name="earthquake" size="10" />
            Monitoreo
          </p>
          <p class="text-lg font-bold text-cyan-400 mt-1">24/7</p>
          <p class="text-[9px] text-gray-500">Tiempo real</p>
        </div>
        <div class="rounded-lg bg-white/5 border border-white/10 p-3">
          <p class="text-[10px] text-gray-400 flex items-center gap-1">
            <BaseIcon name="volcano" size="10" />
            Volcanes
          </p>
          <p class="text-lg font-bold text-orange-400 mt-1">16</p>
          <p class="text-[9px] text-gray-500">Monitoreados</p>
        </div>
      </div>
    </div>

    <!-- Bottom links -->
    <div class="border-t border-white/10 px-3 py-3 space-y-1.5">
      <a
        href="https://www.gob.pe/igp"
        target="_blank"
        rel="noopener"
        class="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-all"
      >
        <BaseIcon name="globe" size="14" />
        Portal GOB.PE
      </a>
      <a
        href="https://www.igp.gob.pe/institucional/"
        target="_blank"
        rel="noopener"
        class="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-all"
      >
        <BaseIcon name="info" size="14" />
        Web Institucional
      </a>
    </div>
  </aside>
</template>

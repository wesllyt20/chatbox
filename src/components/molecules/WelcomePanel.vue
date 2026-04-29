<script setup>
import { ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps({
  suggestions: {
    type: Array,
    default: () => [
      '¿Hubo un sismo reciente en Lima?',
      '¿Qué volcanes están activos en Perú?',
      '¿Cómo actuar durante un sismo?',
      '¿Qué hace el IGP?',
    ],
  },
})

const emit = defineEmits(['select'])

const showServices = ref(false)

const services = [
  {
    category: 'Centros de Monitoreo',
    items: [
      { name: 'Centro Sismológico Nacional (CENSIS)', url: 'https://censis.igp.gob.pe/', icon: 'earthquake' },
      { name: 'Centro Vulcanológico Nacional (CENVUL)', url: 'https://cenvul.igp.gob.pe/', icon: 'volcano' },
      { name: 'PerúSísmico', url: 'https://perusismico.igp.gob.pe/', icon: 'globe' },
      { name: 'Operador Sísmico Virtual (OSIRI)', url: 'https://perusismico.igp.gob.pe/osiri/', icon: 'bot' },
    ],
  },
  {
    category: 'Programas de Investigación',
    items: [
      { name: 'Ciencias de la Tierra Sólida (CTS)', url: 'https://perusismico.igp.gob.pe/cts', icon: 'globe' },
      { name: 'Ciencias Geoambientales (CG)', url: 'https://perusismico.igp.gob.pe/cg', icon: 'leaf' },
      { name: 'Ciencias de la Atmósfera, Hidrósfera y Cambio Climático', url: 'https://perusismico.igp.gob.pe/cahcc', icon: 'cloud' },
      { name: 'Ciencia Climática', url: 'https://cienciaclimatica.igp.gob.pe/', icon: 'cloud' },
    ],
  },
  {
    category: 'Servicios y Recursos',
    items: [
      { name: 'Lahares y Huaicos', url: 'https://grd.igp.gob.pe/lahares-huaicos/', icon: 'alert' },
      { name: 'SASPE', url: 'https://www.igp.gob.pe/servicios/saspe/', icon: 'alert' },
      { name: 'ACELDAT Perú', url: 'https://www.igp.gob.pe/servicios/aceldat-peru/', icon: 'earthquake' },
      { name: 'Repositorio IGP', url: 'https://repositorio.igp.gob.pe/home', icon: 'info' },
      { name: 'Boletines Atmósfera e Hidrósfera', url: 'https://www.igp.gob.pe/programas-de-investigacion/ciencias-de-la-atmosfera-e-hidrosfera/publicaciones/boletines', icon: 'info' },
      { name: 'Infraestructura de Datos Espaciales', url: 'https://www.igp.gob.pe/servicios/infraestructura-de-datos-espaciales/', icon: 'globe' },
    ],
  },
]
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-5 px-4 py-8 text-center">
    <!-- Hero icon -->
    <div class="relative">
      <div class="absolute inset-0 bg-[#0032ff]/20 rounded-full blur-xl scale-150"></div>
      <div class="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-[#0032ff] to-[#0050ff] text-white shadow-lg shadow-[#0032ff]/25">
        <BaseIcon name="sparkle" size="36" />
      </div>
    </div>

    <!-- Title -->
    <div>
      <h2 class="text-xl font-bold text-gray-900">SismoBot — Asistente IA del IGP</h2>
      <p class="mt-1.5 text-sm text-gray-500 max-w-md mx-auto">
        Tu asistente inteligente especializado en sismología, vulcanología y geofísica del Perú.
      </p>
    </div>

    <!-- Quick action buttons -->
    <div class="flex flex-wrap justify-center gap-2">
      <a
        href="https://www.gob.pe/igp"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center gap-1.5 rounded-full bg-[#0032ff]/10 px-3.5 py-1.5 text-xs font-medium text-[#0032ff] hover:bg-[#0032ff]/20 transition-colors"
      >
        <BaseIcon name="globe" size="14" />
        Portal IGP
      </a>
      <a
        href="https://www.igp.gob.pe/institucional/"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center gap-1.5 rounded-full bg-[#0032ff]/10 px-3.5 py-1.5 text-xs font-medium text-[#0032ff] hover:bg-[#0032ff]/20 transition-colors"
      >
        <BaseIcon name="info" size="14" />
        Web Institucional
      </a>
      <button
        class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3.5 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
        @click="showServices = !showServices"
      >
        <BaseIcon name="menu" size="14" />
        {{ showServices ? 'Ocultar Servicios' : 'Ver Servicios IGP' }}
        <BaseIcon :name="showServices ? 'chevron-up' : 'chevron-down'" size="12" />
      </button>
    </div>

    <!-- Services Panel (expandable) -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 max-h-0"
      enter-to-class="opacity-100 max-h-[600px]"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 max-h-[600px]"
      leave-to-class="opacity-0 max-h-0"
    >
      <div v-if="showServices" class="w-full max-w-2xl overflow-hidden">
        <div v-for="group in services" :key="group.category" class="mb-4 last:mb-0">
          <h3 class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 text-left">
            {{ group.category }}
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <a
              v-for="item in group.items"
              :key="item.url"
              :href="item.url"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-2.5 rounded-lg border border-gray-100 bg-white px-3 py-2.5 text-left text-sm text-gray-700 hover:border-[#0032ff]/30 hover:bg-[#0032ff]/5 transition-colors group"
            >
              <div class="flex items-center justify-center h-7 w-7 rounded-lg bg-[#0032ff]/10 text-[#0032ff] shrink-0 group-hover:bg-[#0032ff]/20 transition-colors">
                <BaseIcon :name="item.icon" size="14" />
              </div>
              <span class="text-xs font-medium leading-tight">{{ item.name }}</span>
              <BaseIcon name="external" size="12" class="ml-auto text-gray-300 shrink-0 group-hover:text-[#0032ff]" />
            </a>
          </div>
        </div>
      </div>
    </transition>

    <!-- Consultation label -->
    <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Consultas Frecuentes</p>

    <!-- Suggestions grid -->
    <div class="grid w-full max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
      <button
        v-for="suggestion in suggestions"
        :key="suggestion"
        class="flex items-start gap-2.5 rounded-xl border border-gray-200 bg-white px-4 py-3 text-left text-sm text-gray-700 transition-all hover:border-[#0032ff]/40 hover:bg-[#0032ff]/5 hover:shadow-sm cursor-pointer"
        @click="emit('select', suggestion)"
      >
        <BaseIcon name="earthquake" size="16" class="text-[#0032ff] shrink-0 mt-0.5" />
        <span>{{ suggestion }}</span>
      </button>
    </div>
  </div>
</template>

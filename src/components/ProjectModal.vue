<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import type { ProjectItem } from '@/data/projects'
import { buildWhatsAppUrl } from '@/data/company'

const props = defineProps<{
  isOpen: boolean
  project: ProjectItem | null
  initialIndex?: number
}>()

const emit = defineEmits<{
  close: []
}>()

const activeIndex = ref(0)

const activeImage = computed(() => {
  if (!props.project || props.project.images.length === 0) return null
  return props.project.images[activeIndex.value] ?? props.project.images[0]
})

const whatsappQuoteUrl = computed(() => {
  if (!props.project) return buildWhatsAppUrl()
  return buildWhatsAppUrl(
    `Hola Laberintos Praderas, me interesa cotizar un proyecto similar a "${props.project.title}" (${props.project.clientName}).`,
  )
})

const syncState = () => {
  if (!props.project) return
  const idx = props.initialIndex ?? 0
  activeIndex.value = idx >= 0 && idx < props.project.images.length ? idx : 0
}

watch(
  () => props.isOpen,
  (open) => {
    if (open) {
      syncState()
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  },
)

watch(() => props.project, syncState)

const close = () => emit('close')

const prev = () => {
  if (!props.project || props.project.images.length <= 1) return
  activeIndex.value =
    (activeIndex.value - 1 + props.project.images.length) % props.project.images.length
}

const next = () => {
  if (!props.project || props.project.images.length <= 1) return
  activeIndex.value = (activeIndex.value + 1) % props.project.images.length
}

const handleKeydown = (e: KeyboardEvent) => {
  if (!props.isOpen) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowLeft') prev()
  else if (e.key === 'ArrowRight') next()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Transition name="fade">
    <div
      v-if="isOpen && project"
      class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75"
      role="dialog"
      aria-modal="true"
      :aria-label="project.title"
      @click.self="close"
    >
      <div
        class="relative bg-white rounded-md shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col lg:flex-row overflow-hidden border border-slate-200"
      >
        <!-- Cerrar -->
        <button
          type="button"
          @click="close"
          class="absolute top-3 right-3 z-20 p-2 rounded bg-white/95 hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-sm"
          aria-label="Cerrar detalle de proyecto"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <!-- Columna de fotografías -->
        <div class="lg:flex-1 bg-slate-900 flex flex-col justify-between min-h-[260px] sm:min-h-[360px]">
          <div class="relative flex-1 flex items-center justify-center p-4 bg-slate-900">
            <img
              v-if="activeImage"
              :src="activeImage.src"
              :alt="`${project.title} - ${project.clientName}`"
              :width="activeImage.width"
              :height="activeImage.height"
              class="max-h-[48vh] lg:max-h-[72vh] w-auto object-contain rounded-sm"
            />

            <template v-if="project.images.length > 1">
              <button
                type="button"
                @click="prev"
                class="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded bg-black/60 hover:bg-black/80 text-white"
                aria-label="Foto anterior"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                @click="next"
                class="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded bg-black/60 hover:bg-black/80 text-white"
                aria-label="Foto siguiente"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </template>
          </div>

          <div
            v-if="project.images.length > 1"
            class="flex items-center gap-2 p-3 bg-slate-950/90 border-t border-white/10 overflow-x-auto"
          >
            <button
              v-for="(img, idx) in project.images"
              :key="img.src"
              type="button"
              @click="activeIndex = idx"
              :class="[
                'h-14 w-20 flex-shrink-0 rounded-sm overflow-hidden border-2 transition-opacity',
                idx === activeIndex
                  ? 'border-accent-500 opacity-100'
                  : 'border-transparent opacity-60 hover:opacity-100',
              ]"
            >
              <img :src="img.src" :alt="`Miniatura ${idx + 1}`" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        <!-- Ficha técnica del proyecto -->
        <div class="w-full lg:w-[380px] flex-shrink-0 p-6 sm:p-8 flex flex-col overflow-y-auto bg-white">
          <div class="flex items-center gap-3 pb-4 border-b border-slate-200">
            <div
              v-if="project.clientLogo"
              class="h-12 w-12 rounded border border-slate-200 bg-white p-1 flex items-center justify-center flex-shrink-0"
            >
              <img
                :src="project.clientLogo"
                :alt="`Logo ${project.clientName}`"
                class="max-h-full max-w-full object-contain"
              />
            </div>
            <div>
              <p class="text-xs font-bold uppercase tracking-wider text-accent-600">
                {{ project.category }}
              </p>
              <p class="text-sm font-semibold text-slate-700">{{ project.clientName }}</p>
            </div>
          </div>

          <h2 class="text-2xl font-bold text-brand-900 mt-5 leading-tight">
            {{ project.title }}
          </h2>
          <p class="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-2">
            {{ project.scope }}
          </p>

          <p class="text-sm text-slate-700 leading-relaxed mt-4">
            {{ project.description }}
          </p>

          <div class="mt-6 pt-5 border-t border-slate-200 space-y-2.5 lg:mt-auto">
            <a
              :href="whatsappQuoteUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold px-4 py-3 rounded transition-colors"
            >
              <span>Cotizar un proyecto similar</span>
              <span aria-hidden="true">→</span>
            </a>
            <RouterLink
              :to="{ path: '/contacto', hash: '#cotizador', query: { proyecto: project.title } }"
              @click="close"
              class="w-full inline-flex items-center justify-center border border-slate-300 hover:border-brand-900 text-brand-900 text-sm font-semibold px-4 py-2.5 rounded transition-colors"
            >
              Abrir cotizador detallado
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

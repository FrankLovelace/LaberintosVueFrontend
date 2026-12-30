<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch } from 'vue'

export interface LightboxItem {
  src: string
  alt: string
  width?: number
  height?: number
}

const props = defineProps<{
  isOpen: boolean
  items: LightboxItem[]
  currentIndex: number
}>()

const emit = defineEmits<{
  close: []
  'update:currentIndex': [index: number]
}>()

const currentItem = computed(() => props.items[props.currentIndex] ?? null)
const hasNavigation = computed(() => props.items.length > 1)

const close = () => emit('close')

const prev = () => {
  if (!hasNavigation.value) return
  const nextIdx = (props.currentIndex - 1 + props.items.length) % props.items.length
  emit('update:currentIndex', nextIdx)
}

const next = () => {
  if (!hasNavigation.value) return
  const nextIdx = (props.currentIndex + 1) % props.items.length
  emit('update:currentIndex', nextIdx)
}

const handleKeydown = (e: KeyboardEvent) => {
  if (!props.isOpen) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowLeft') prev()
  else if (e.key === 'ArrowRight') next()
}

watch(
  () => props.isOpen,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  },
)

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Transition name="fade">
    <div
      v-if="isOpen && currentItem"
      class="fixed inset-0 z-50 bg-slate-950/95 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Visor de galería de obra"
      @click.self="close"
    >
      <!-- Barra superior del visor -->
      <div class="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 text-white">
        <span class="text-sm font-medium text-slate-300 tabular-nums">
          Fotografía {{ currentIndex + 1 }} de {{ items.length }}
        </span>
        <button
          type="button"
          @click="close"
          class="p-2 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          title="Cerrar (Esc)"
          aria-label="Cerrar visor"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Imagen principal -->
      <div
        class="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden"
        @click.self="close"
      >
        <button
          v-if="hasNavigation"
          type="button"
          @click.stop="prev"
          class="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 p-3 rounded bg-black/60 hover:bg-black/90 text-white border border-white/15 transition-colors"
          aria-label="Fotografía anterior"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <img
          :src="currentItem.src"
          :alt="currentItem.alt"
          class="max-w-full max-h-[82vh] object-contain rounded-sm shadow-2xl select-none"
        />

        <button
          v-if="hasNavigation"
          type="button"
          @click.stop="next"
          class="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 p-3 rounded bg-black/60 hover:bg-black/90 text-white border border-white/15 transition-colors"
          aria-label="Fotografía siguiente"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.16s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

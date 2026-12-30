<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { PROJECTS, type ProjectItem } from '@/data/projects'
import { GALLERY_PHOTOS } from '@/data/gallery'
import ProjectModal from '@/components/ProjectModal.vue'
import ImageLightbox, { type LightboxItem } from '@/components/ImageLightbox.vue'
import CallToAction from '@/components/CallToAction.vue'

const route = useRoute()
const router = useRouter()

type TabKey = 'destacados' | 'galeria'
type OrientationFilter = 'all' | 'landscape' | 'portrait'
type GalleryLayout = 'masonry' | 'grid'

const activeTab = ref<TabKey>(route.query.tab === 'galeria' ? 'galeria' : 'destacados')
const orientation = ref<OrientationFilter>('all')
const layoutMode = ref<GalleryLayout>('masonry')

const BATCH_SIZE = 36
const visibleCount = ref(BATCH_SIZE)

// Modal de proyecto destacado
const isModalOpen = ref(false)
const selectedProject = ref<ProjectItem | null>(null)
const selectedProjectImageIndex = ref(0)

// Lightbox de galería completa
const isLightboxOpen = ref(false)
const lightboxIndex = ref(0)

watch(
  () => route.query.tab,
  (tab) => {
    activeTab.value = tab === 'galeria' ? 'galeria' : 'destacados'
  },
)

const switchTab = (tab: TabKey) => {
  activeTab.value = tab
  router.replace({ query: tab === 'galeria' ? { tab: 'galeria' } : {} })
}

const landscapeCount = GALLERY_PHOTOS.filter((p) => p.width > p.height * 1.08).length
const portraitCount = GALLERY_PHOTOS.filter((p) => p.height > p.width * 1.08).length

const filteredGallery = computed(() => {
  if (orientation.value === 'landscape') {
    return GALLERY_PHOTOS.filter((p) => p.width > p.height * 1.08)
  }
  if (orientation.value === 'portrait') {
    return GALLERY_PHOTOS.filter((p) => p.height > p.width * 1.08)
  }
  return GALLERY_PHOTOS
})

const visibleGallery = computed(() => filteredGallery.value.slice(0, visibleCount.value))
const remainingCount = computed(() =>
  Math.max(0, filteredGallery.value.length - visibleCount.value),
)

const lightboxItems = computed<LightboxItem[]>(() =>
  filteredGallery.value.map((p) => ({
    src: p.full,
    alt: `Fotografía de obra #${p.id} — Laberintos Praderas`,
    width: p.fullWidth,
    height: p.fullHeight,
  })),
)

const setOrientation = (mode: OrientationFilter) => {
  orientation.value = mode
  visibleCount.value = BATCH_SIZE
}

const loadMore = () => {
  visibleCount.value = Math.min(filteredGallery.value.length, visibleCount.value + BATCH_SIZE)
}

const loadAll = () => {
  visibleCount.value = filteredGallery.value.length
}

const openProjectModal = (project: ProjectItem, imageIndex = 0) => {
  selectedProject.value = project
  selectedProjectImageIndex.value = imageIndex
  isModalOpen.value = true
}

const openGalleryLightbox = (index: number) => {
  lightboxIndex.value = index
  isLightboxOpen.value = true
}
</script>

<template>
  <main>
    <!-- Encabezado -->
    <section class="bg-brand-950 text-white border-b border-brand-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <p class="text-xs font-bold uppercase tracking-widest text-accent-500">
          Portafolio de Obra Real
        </p>
        <h1 class="mt-2 text-3xl sm:text-5xl font-extrabold">
          Proyectos y galería de instalaciones
        </h1>
        <p class="mt-4 max-w-3xl text-slate-300 text-base sm:text-lg leading-relaxed">
          Explora casos documentados y nuestro archivo histórico con
          <strong class="text-white tabular-nums">{{ GALLERY_PHOTOS.length }}</strong> fotografías
          reales de laberintos, trampolines, áreas de bebés, canchas y remodelaciones construidas
          por nuestro equipo.
        </p>
      </div>
    </section>

    <!-- Selector de pestañas -->
    <div class="bg-white border-b border-slate-200 sticky top-20 z-30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-6">
        <button
          type="button"
          @click="switchTab('destacados')"
          :class="[
            'py-4 text-sm sm:text-base font-bold border-b-2 transition-colors',
            activeTab === 'destacados'
              ? 'border-accent-500 text-brand-900'
              : 'border-transparent text-slate-500 hover:text-brand-900',
          ]"
        >
          Proyectos Destacados ({{ PROJECTS.length }})
        </button>

        <button
          type="button"
          @click="switchTab('galeria')"
          :class="[
            'py-4 text-sm sm:text-base font-bold border-b-2 transition-colors tabular-nums',
            activeTab === 'galeria'
              ? 'border-accent-500 text-brand-900'
              : 'border-transparent text-slate-500 hover:text-brand-900',
          ]"
        >
          Galería Completa de Obra ({{ GALLERY_PHOTOS.length }})
        </button>
      </div>
    </div>

    <!-- TAB 1: PROYECTOS DESTACADOS -->
    <section v-if="activeTab === 'destacados'" class="py-12 lg:py-16 bg-surface">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <article
            v-for="project in PROJECTS"
            :key="project.id"
            class="bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col hover:border-brand-700 transition-colors"
          >
            <!-- Mosaico de fotos -->
            <div class="aspect-[4/3] bg-slate-100 p-1.5 border-b border-slate-200">
              <div class="flex h-full w-full gap-1.5">
                <button
                  v-if="project.images[0]"
                  type="button"
                  @click="openProjectModal(project, 0)"
                  :class="[
                    'h-full overflow-hidden rounded-sm group relative',
                    project.images.length > 1 ? 'w-3/4' : 'w-full',
                  ]"
                >
                  <img
                    :src="project.images[0].src"
                    :alt="`${project.title} — ${project.clientName}`"
                    class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div
                  v-if="project.images.length > 1"
                  class="w-1/4 flex flex-col gap-1.5 h-full"
                >
                  <button
                    v-for="(img, idx) in project.images.slice(1)"
                    :key="img.src"
                    type="button"
                    @click="openProjectModal(project, idx + 1)"
                    class="flex-1 overflow-hidden rounded-sm group"
                  >
                    <img
                      :src="img.src"
                      :alt="`${project.title} foto ${idx + 2}`"
                      loading="lazy"
                      class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                </div>
              </div>
            </div>

            <!-- Contenido -->
            <div
              class="p-6 flex flex-col flex-1 cursor-pointer"
              @click="openProjectModal(project, 0)"
            >
              <div class="flex items-start justify-between gap-4">
                <div>
                  <span class="text-xs font-bold uppercase tracking-wider text-accent-600">
                    {{ project.category }}
                  </span>
                  <h2 class="mt-1 text-2xl font-bold text-brand-900">
                    {{ project.title }}
                  </h2>
                  <p class="mt-0.5 text-xs font-semibold text-slate-500">
                    Cliente: {{ project.clientName }}
                  </p>
                </div>
                <div
                  v-if="project.clientLogo"
                  class="h-12 w-12 rounded border border-slate-200 bg-white p-1 flex items-center justify-center flex-shrink-0"
                >
                  <img
                    :src="project.clientLogo"
                    :alt="`Logo ${project.clientName}`"
                    loading="lazy"
                    class="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>

              <p class="mt-4 text-sm text-slate-700 leading-relaxed">
                {{ project.description }}
              </p>

              <div
                class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-brand-900"
              >
                <span>Ver ficha y fotos ({{ project.images.length }}) →</span>
                <span class="text-xs text-slate-500 font-normal">{{ project.scope }}</span>
              </div>
            </div>
          </article>
        </div>

        <!-- Enlace a la pared completa -->
        <div
          class="mt-12 bg-white border border-slate-200 rounded-md p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h3 class="text-xl font-bold text-brand-900">
              ¿Quieres ver más ejemplos de estructuras terminadas?
            </h3>
            <p class="text-sm text-slate-600 mt-1">
              Explora la galería completa con {{ GALLERY_PHOTOS.length }} fotos reales de obra
              en formato pared adaptable a fotos horizontales y verticales.
            </p>
          </div>
          <button
            type="button"
            @click="switchTab('galeria')"
            class="bg-brand-900 hover:bg-brand-800 text-white text-sm font-semibold px-5 py-3 rounded transition-colors flex-shrink-0"
          >
            Abrir Galería ({{ GALLERY_PHOTOS.length }} fotos)
          </button>
        </div>
      </div>
    </section>

    <!-- TAB 2: GALERÍA COMPLETA (PARED MASONRY TIPO PINTEREST + OPCIÓN GRID) -->
    <section v-else class="py-10 lg:py-14 bg-surface">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Controles de vista y filtro -->
        <div
          class="bg-white border border-slate-200 rounded-md p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              @click="setOrientation('all')"
              :class="[
                'px-3 py-1.5 rounded text-xs font-semibold border transition-colors tabular-nums',
                orientation === 'all'
                  ? 'bg-brand-900 text-white border-brand-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-brand-700',
              ]"
            >
              Todas ({{ GALLERY_PHOTOS.length }})
            </button>
            <button
              type="button"
              @click="setOrientation('landscape')"
              :class="[
                'px-3 py-1.5 rounded text-xs font-semibold border transition-colors tabular-nums',
                orientation === 'landscape'
                  ? 'bg-brand-900 text-white border-brand-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-brand-700',
              ]"
            >
              Horizontales ({{ landscapeCount }})
            </button>
            <button
              type="button"
              @click="setOrientation('portrait')"
              :class="[
                'px-3 py-1.5 rounded text-xs font-semibold border transition-colors tabular-nums',
                orientation === 'portrait'
                  ? 'bg-brand-900 text-white border-brand-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-brand-700',
              ]"
            >
              Verticales ({{ portraitCount }})
            </button>
          </div>

          <div class="flex items-center justify-between md:justify-end gap-4">
            <span class="text-xs text-slate-500 tabular-nums">
              Mostrando {{ visibleGallery.length }} de {{ filteredGallery.length }}
            </span>
            <div class="inline-flex rounded border border-slate-300 overflow-hidden text-xs font-semibold">
              <button
                type="button"
                @click="layoutMode = 'masonry'"
                :class="[
                  'px-3 py-1.5 transition-colors',
                  layoutMode === 'masonry'
                    ? 'bg-brand-900 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-50',
                ]"
                title="Respeta la proporción real de cada foto vertical y horizontal"
              >
                Pared Masonry
              </button>
              <button
                type="button"
                @click="layoutMode = 'grid'"
                :class="[
                  'px-3 py-1.5 border-l border-slate-300 transition-colors',
                  layoutMode === 'grid'
                    ? 'bg-brand-900 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-50',
                ]"
                title="Cuadrícula uniforme"
              >
                Cuadrícula
              </button>
            </div>
          </div>
        </div>

        <!-- MODO 1: PARED MASONRY (respeta fotos verticales y horizontales sin recortar) -->
        <div
          v-if="layoutMode === 'masonry'"
          class="columns-2 sm:columns-3 lg:columns-4 gap-3"
        >
          <button
            v-for="(photo, index) in visibleGallery"
            :key="photo.id"
            type="button"
            @click="openGalleryLightbox(index)"
            class="mb-3 block w-full break-inside-avoid bg-white border border-slate-200 rounded overflow-hidden hover:border-brand-700 transition-colors group focus:outline-none focus:ring-2 focus:ring-accent-500"
          >
            <img
              :src="photo.thumb"
              :alt="`Instalación comercial #${photo.id} — Laberintos Praderas`"
              :width="photo.width"
              :height="photo.height"
              loading="lazy"
              decoding="async"
              class="w-full h-auto block transition-opacity duration-200 group-hover:opacity-95"
            />
          </button>
        </div>

        <!-- MODO 2: CUADRÍCULA UNIFORME -->
        <div
          v-else
          class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
        >
          <button
            v-for="(photo, index) in visibleGallery"
            :key="photo.id"
            type="button"
            @click="openGalleryLightbox(index)"
            class="aspect-[4/3] block w-full bg-white border border-slate-200 rounded overflow-hidden hover:border-brand-700 transition-colors group focus:outline-none focus:ring-2 focus:ring-accent-500"
          >
            <img
              :src="photo.thumb"
              :alt="`Instalación comercial #${photo.id} — Laberintos Praderas`"
              :width="photo.width"
              :height="photo.height"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        </div>

        <!-- Paginación controlada -->
        <div
          v-if="remainingCount > 0"
          class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <button
            type="button"
            @click="loadMore"
            class="bg-brand-900 hover:bg-brand-800 text-white text-sm font-semibold px-6 py-3 rounded transition-colors tabular-nums"
          >
            Cargar {{ Math.min(BATCH_SIZE, remainingCount) }} fotos más
          </button>
          <button
            type="button"
            @click="loadAll"
            class="border border-slate-300 bg-white hover:border-brand-900 text-brand-900 text-sm font-semibold px-5 py-3 rounded transition-colors tabular-nums"
          >
            Mostrar todas ({{ remainingCount }} restantes)
          </button>
        </div>
      </div>
    </section>

    <CallToAction />

    <ProjectModal
      :is-open="isModalOpen"
      :project="selectedProject"
      :initial-index="selectedProjectImageIndex"
      @close="isModalOpen = false"
    />

    <ImageLightbox
      :is-open="isLightboxOpen"
      :items="lightboxItems"
      v-model:current-index="lightboxIndex"
      @close="isLightboxOpen = false"
    />
  </main>
</template>

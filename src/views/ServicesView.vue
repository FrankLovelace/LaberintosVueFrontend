<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { SERVICE_LINES } from '@/data/services'
import CallToAction from '@/components/CallToAction.vue'
import ImageLightbox, { type LightboxItem } from '@/components/ImageLightbox.vue'

const lightboxItems = ref<LightboxItem[]>([])
const lightboxIndex = ref(0)
const isLightboxOpen = ref(false)

const openPhoto = (src: string, alt: string) => {
  lightboxItems.value = [{ src, alt }]
  lightboxIndex.value = 0
  isLightboxOpen.value = true
}
</script>

<template>
  <main>
    <!-- Encabezado de sección -->
    <section class="bg-brand-950 text-white border-b border-brand-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <p class="text-xs font-bold uppercase tracking-widest text-accent-500">
          Catálogo de Fabricación
        </p>
        <h1 class="mt-2 text-3xl sm:text-5xl font-extrabold">
          Soluciones y líneas de fabricación
        </h1>
        <p class="mt-4 max-w-3xl text-slate-300 text-base sm:text-lg leading-relaxed">
          Cada estructura se fabrica a la medida de tu local en nuestro taller en Nuevo León y se
          instala en cualquier estado de México. También realizamos remodelaciones y mantenimiento
          preventivo de equipos existentes.
        </p>

        <!-- Índice rápido -->
        <nav
          aria-label="Índice de soluciones"
          class="mt-8 flex flex-wrap gap-2.5"
        >
          <a
            v-for="service in SERVICE_LINES"
            :key="service.id"
            :href="`#${service.id}`"
            class="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded border border-white/15 transition-colors"
          >
            <span class="text-accent-500 tabular-nums">{{ service.code }}</span>
            <span>{{ service.shortTitle }}</span>
          </a>
        </nav>
      </div>
    </section>

    <!-- Fichas técnicas detalladas -->
    <section class="py-12 lg:py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <article
          v-for="(service, idx) in SERVICE_LINES"
          :id="service.id"
          :key="service.id"
          class="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-14 border-b border-slate-200 last:border-b-0 last:pb-0"
        >
          <!-- Columna fotografía -->
          <div
            :class="[
              'lg:col-span-6 space-y-3',
              idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1',
            ]"
          >
            <button
              type="button"
              @click="openPhoto(service.image, service.title)"
              class="block w-full border border-slate-200 rounded-md overflow-hidden bg-slate-100 text-left group"
              title="Ampliar fotografía"
            >
              <img
                :src="service.image"
                :alt="service.title"
                class="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>

            <div
              v-if="service.secondaryImage"
              class="grid grid-cols-2 gap-3 items-center bg-surface border border-slate-200 rounded p-3"
            >
              <button
                type="button"
                @click="openPhoto(service.secondaryImage, `${service.title} - vista adicional`)"
                class="overflow-hidden rounded-sm border border-slate-200"
              >
                <img
                  :src="service.secondaryImage"
                  :alt="`${service.title} - referencia adicional`"
                  loading="lazy"
                  class="w-full h-24 object-cover hover:opacity-90 transition-opacity"
                />
              </button>
              <p class="text-xs text-slate-600 leading-relaxed">
                También fabricamos configuraciones para interior o exterior adaptadas a tu espacio.
                Haz clic en cualquier foto para ampliarla.
              </p>
            </div>
          </div>

          <!-- Columna ficha técnica -->
          <div
            :class="[
              'lg:col-span-6',
              idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2',
            ]"
          >
            <div class="flex items-center gap-3">
              <span
                class="inline-block bg-brand-900 text-white text-xs font-bold px-2.5 py-1 rounded-sm tabular-nums"
              >
                LÍNEA {{ service.code }}
              </span>
            </div>

            <h2 class="mt-3 text-3xl font-bold text-brand-900">
              {{ service.title }}
            </h2>

            <p class="mt-3 text-slate-700 leading-relaxed">
              {{ service.description }}
            </p>

            <!-- Ideal para -->
            <div class="mt-5">
              <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
                Ideal para
              </p>
              <div class="mt-2 flex flex-wrap gap-2">
                <span
                  v-for="sector in service.idealFor"
                  :key="sector"
                  class="bg-surface border border-slate-200 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-sm"
                >
                  {{ sector }}
                </span>
              </div>
            </div>

            <!-- Alcance y especificaciones -->
            <div class="mt-6">
              <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
                Especificaciones y alcance
              </p>
              <ul class="mt-3 space-y-2.5 text-sm text-slate-700">
                <li
                  v-for="spec in service.specs"
                  :key="spec"
                  class="flex items-start gap-2.5"
                >
                  <svg
                    class="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>{{ spec }}</span>
                </li>
              </ul>
            </div>

            <!-- Materiales -->
            <div class="mt-6 bg-surface border border-slate-200 rounded p-4 text-xs text-slate-700">
              <span class="font-bold uppercase tracking-wider text-brand-900 block mb-1">
                Materiales principales
              </span>
              {{ service.materials }}
            </div>

            <div class="mt-6 flex flex-wrap gap-3">
              <RouterLink
                :to="{
                  path: '/contacto',
                  hash: '#cotizador',
                  query: { servicio: service.shortTitle },
                }"
                class="inline-flex items-center justify-center bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold px-5 py-3 rounded transition-colors"
              >
                Cotizar {{ service.shortTitle }}
              </RouterLink>
              <RouterLink
                to="/proyectos?tab=galeria"
                class="inline-flex items-center justify-center border border-slate-300 hover:border-brand-900 text-brand-900 text-sm font-semibold px-5 py-3 rounded transition-colors"
              >
                Ver fotos de obra
              </RouterLink>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Bloque de Remodelación y Mantenimiento -->
    <section class="py-14 bg-surface border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="bg-white border border-slate-200 border-l-4 border-l-accent-500 rounded-md p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div class="max-w-2xl">
            <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
              Servicio Postventa y Renovación
            </p>
            <h2 class="mt-1 text-2xl font-bold text-brand-900">
              ¿Ya cuentas con un laberinto o área de juego que necesita remodelación?
            </h2>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">
              Realizamos sustitución de mallas, cambio de forros y espuma protectora, refuerzo de
              estructuras, reemplazo de resbaladillas y actualización completa para alargar la vida
              útil y seguridad de tu inversión.
            </p>
          </div>
          <RouterLink
            :to="{
              path: '/contacto',
              hash: '#cotizador',
              query: { servicio: 'Remodelación o Mantenimiento' },
            }"
            class="inline-flex items-center justify-center bg-brand-900 hover:bg-brand-800 text-white text-sm font-semibold px-6 py-3.5 rounded transition-colors flex-shrink-0"
          >
            Solicitar Mantenimiento
          </RouterLink>
        </div>
      </div>
    </section>

    <CallToAction />

    <ImageLightbox
      :is-open="isLightboxOpen"
      :items="lightboxItems"
      v-model:current-index="lightboxIndex"
      @close="isLightboxOpen = false"
    />
  </main>
</template>

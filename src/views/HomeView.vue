<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { COMPANY, buildWhatsAppUrl } from '@/data/company'
import { PROCESS_STEPS, SECTORS, SERVICE_LINES } from '@/data/services'
import { CLIENTS } from '@/data/clients'
import { PROJECTS, type ProjectItem } from '@/data/projects'
import { GALLERY_PHOTOS } from '@/data/gallery'
import ProjectModal from '@/components/ProjectModal.vue'
import QuoteBuilder from '@/components/QuoteBuilder.vue'

const selectedProject = ref<ProjectItem | null>(null)
const isModalOpen = ref(false)

const homeClients = CLIENTS.slice(0, 12)

const openProject = (project: ProjectItem) => {
  selectedProject.value = project
  isModalOpen.value = true
}

const closeProject = () => {
  isModalOpen.value = false
}
</script>

<template>
  <main>
    <!-- 1. HERO EDITORIAL INDUSTRIAL -->
    <section class="bg-surface border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-6">
            <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
              Fabricantes Directos · Sede en Nuevo León · Cobertura en Todo México
            </p>
            <h1 class="mt-3 text-4xl sm:text-5xl font-extrabold text-brand-900 leading-[1.08]">
              Diseño y fabricación de laberintos infantiles y áreas de juego comerciales
            </h1>
            <p class="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed">
              Construimos estructuras a la medida para salones de fiestas, restaurantes, centros de
              entretenimiento y escuelas. Sin intermediarios: diseño adaptado a tu local,
              fabricación de uso rudo e instalación en toda la República Mexicana.
            </p>

            <div class="mt-7 flex flex-col sm:flex-row gap-3">
              <RouterLink
                to="/contacto#cotizador"
                class="inline-flex items-center justify-center bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3.5 rounded text-sm transition-colors"
              >
                Solicitar Cotización
              </RouterLink>
              <RouterLink
                to="/proyectos"
                class="inline-flex items-center justify-center border border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-white font-semibold px-6 py-3.5 rounded text-sm transition-colors"
              >
                Ver Proyectos y Galería ({{ GALLERY_PHOTOS.length }})
              </RouterLink>
            </div>

            <!-- Franja de hechos reales -->
            <dl class="mt-9 pt-6 border-t border-slate-300/80 grid grid-cols-3 gap-4">
              <div>
                <dt class="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                  Trayectoria
                </dt>
                <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-brand-900 tabular-nums">
                  +10 años
                </dd>
              </div>
              <div>
                <dt class="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                  Clientes
                </dt>
                <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-brand-900 tabular-nums">
                  {{ CLIENTS.length }}+
                </dd>
              </div>
              <div>
                <dt class="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                  Cobertura
                </dt>
                <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-brand-900">
                  México
                </dd>
              </div>
            </dl>
          </div>

          <!-- Fotografía real principal -->
          <div class="lg:col-span-6">
            <figure class="bg-white border border-slate-200 rounded-md overflow-hidden shadow-md">
              <img
                src="/media/brand/hero-main.webp"
                alt="Laberinto infantil comercial multinivel fabricado e instalado por Laberintos Praderas"
                width="1600"
                height="1200"
                class="w-full aspect-[4/3] object-cover block"
              />
              <figcaption
                class="px-4 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-600"
              >
                <span class="font-medium text-brand-900">
                  Estructura comercial multinivel fabricada a la medida
                </span>
                <RouterLink
                  to="/proyectos?tab=galeria"
                  class="text-accent-600 hover:underline font-semibold whitespace-nowrap"
                >
                  Ver {{ GALLERY_PHOTOS.length }} fotos →
                </RouterLink>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. LÍNEAS DE FABRICACIÓN -->
    <section class="py-16 lg:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200"
        >
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
              Catálogo de Soluciones
            </p>
            <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-brand-900">
              Líneas de fabricación comercial
            </h2>
          </div>
          <RouterLink
            to="/servicios"
            class="text-sm font-semibold text-brand-900 hover:text-accent-600 transition-colors"
          >
            Ver especificaciones técnicas completas →
          </RouterLink>
        </div>

        <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <article
            v-for="service in SERVICE_LINES"
            :key="service.id"
            class="bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col hover:border-brand-700 transition-colors"
          >
            <div class="aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200">
              <img
                :src="service.image"
                :alt="service.title"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>

            <div class="p-6 flex flex-col flex-1">
              <div class="flex items-baseline gap-3">
                <span class="text-xs font-bold text-accent-600 tabular-nums">
                  {{ service.code }}
                </span>
                <h3 class="text-xl font-bold text-brand-900">{{ service.title }}</h3>
              </div>

              <p class="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {{ service.summary }}
              </p>

              <ul class="mt-4 space-y-1.5 text-sm text-slate-700">
                <li
                  v-for="spec in service.specs.slice(0, 2)"
                  :key="spec"
                  class="flex items-start gap-2"
                >
                  <span class="mt-1.5 h-1.5 w-1.5 rounded-sm bg-accent-500 flex-shrink-0"></span>
                  <span>{{ spec }}</span>
                </li>
              </ul>

              <div
                class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4 text-sm font-semibold"
              >
                <RouterLink
                  :to="`/servicios#${service.id}`"
                  class="text-brand-900 hover:text-accent-600 transition-colors"
                >
                  Ver ficha técnica →
                </RouterLink>
                <RouterLink
                  :to="{
                    path: '/contacto',
                    hash: '#cotizador',
                    query: { servicio: service.shortTitle },
                  }"
                  class="text-accent-600 hover:text-accent-700 transition-colors"
                >
                  Cotizar
                </RouterLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. SECTORES QUE EQUIPAMOS -->
    <section class="py-14 bg-surface border-y border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
            Aplicaciones Comerciales
          </p>
          <h2 class="mt-2 text-2xl sm:text-3xl font-bold text-brand-900">
            Giros de negocio que equipamos en todo México
          </h2>
        </div>

        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="sector in SECTORS"
            :key="sector.title"
            class="bg-white border border-slate-200 border-t-4 border-t-brand-900 rounded-b-md p-5"
          >
            <h3 class="text-lg font-bold text-brand-900">{{ sector.title }}</h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">{{ sector.detail }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. PROYECTOS DESTACADOS -->
    <section class="py-16 lg:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200"
        >
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
              Obra Documentada
            </p>
            <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-brand-900">
              Proyectos realizados
            </h2>
          </div>
          <div class="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <RouterLink
              to="/proyectos"
              class="text-brand-900 hover:text-accent-600 transition-colors"
            >
              Ver todos los casos →
            </RouterLink>
            <span class="text-slate-300">|</span>
            <RouterLink
              to="/proyectos?tab=galeria"
              class="text-accent-600 hover:text-accent-700 transition-colors"
            >
              Galería de {{ GALLERY_PHOTOS.length }} fotos →
            </RouterLink>
          </div>
        </div>

        <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <article
            v-for="project in PROJECTS"
            :key="project.id"
            class="bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col cursor-pointer hover:border-brand-700 transition-colors group"
            @click="openProject(project)"
          >
            <div class="aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200 relative">
              <img
                v-if="project.images[0]"
                :src="project.images[0].src"
                :alt="`${project.title} - ${project.clientName}`"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span
                class="absolute bottom-3 left-3 bg-brand-950/90 text-white text-xs font-semibold px-2.5 py-1 rounded-sm"
              >
                {{ project.category }}
              </span>
            </div>

            <div class="p-6 flex flex-col flex-1">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Cliente: {{ project.clientName }}
                  </p>
                  <h3 class="mt-1 text-xl font-bold text-brand-900">
                    {{ project.title }}
                  </h3>
                </div>
                <div
                  v-if="project.clientLogo"
                  class="h-11 w-11 rounded border border-slate-200 bg-white p-1 flex items-center justify-center flex-shrink-0"
                >
                  <img
                    :src="project.clientLogo"
                    :alt="`Logo ${project.clientName}`"
                    loading="lazy"
                    class="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>

              <p class="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                {{ project.description }}
              </p>

              <div class="mt-5 pt-4 border-t border-slate-100 text-sm font-semibold text-brand-900">
                Ver detalle del proyecto →
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. PROCESO LLAVE EN MANO -->
    <section class="py-16 bg-brand-900 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="text-xs font-bold uppercase tracking-widest text-accent-500">
            Cómo Trabajamos
          </p>
          <h2 class="mt-2 text-3xl sm:text-4xl font-bold">
            Proceso llave en mano desde fábrica hasta tu local
          </h2>
        </div>

        <div class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="step in PROCESS_STEPS"
            :key="step.number"
            class="border border-white/15 bg-brand-950/40 rounded-md p-6"
          >
            <span class="text-2xl font-extrabold text-accent-500 tabular-nums">
              {{ step.number }}
            </span>
            <h3 class="mt-3 text-lg font-bold text-white">{{ step.title }}</h3>
            <p class="mt-2 text-sm text-slate-300 leading-relaxed">
              {{ step.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. MURO DE CLIENTES REALES -->
    <section class="py-16 bg-surface border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200"
        >
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
              Respaldo Comercial
            </p>
            <h2 class="mt-2 text-3xl font-bold text-brand-900">
              Negocios que confían en nuestro trabajo
            </h2>
          </div>
          <RouterLink
            to="/clientes"
            class="text-sm font-semibold text-brand-900 hover:text-accent-600 transition-colors"
          >
            Ver directorio completo ({{ CLIENTS.length }} clientes) →
          </RouterLink>
        </div>

        <div class="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <component
            :is="client.website ? 'a' : 'div'"
            v-for="client in homeClients"
            :key="client.id"
            :href="client.website || undefined"
            :target="client.website ? '_blank' : undefined"
            :rel="client.website ? 'noopener noreferrer' : undefined"
            :title="client.name"
            class="bg-white border border-slate-200 rounded p-3.5 h-28 flex flex-col items-center justify-center hover:border-brand-700 transition-colors"
          >
            <img
              :src="client.logo"
              :alt="`Logo de ${client.name}`"
              :width="client.width"
              :height="client.height"
              loading="lazy"
              class="max-h-16 max-w-full object-contain"
            />
          </component>
        </div>
      </div>
    </section>

    <!-- 7. COTIZADOR DIRECTO B2B -->
    <section class="py-16 lg:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-5 space-y-6">
            <div>
              <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
                Atención Directa
              </p>
              <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-brand-900">
                Cotiza tu proyecto sin intermediarios
              </h2>
              <p class="mt-3 text-slate-600 leading-relaxed">
                Trabajamos proyectos nuevos, ampliaciones y remodelaciones de áreas existentes.
                Envíanos los datos generales de tu espacio y te respondemos directamente.
              </p>
            </div>

            <div class="bg-surface border border-slate-200 rounded-md p-5 space-y-3 text-sm">
              <p class="font-bold text-brand-900">Contacto directo</p>
              <p class="text-slate-700">
                <span class="font-semibold">WhatsApp:</span>
                <a
                  :href="buildWhatsAppUrl('Hola Laberintos Praderas, solicito información para cotizar.')"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ml-1 text-brand-900 hover:text-accent-600 font-semibold tabular-nums"
                >
                  {{ COMPANY.phoneDisplay }}
                </a>
              </p>
              <p class="text-slate-700">
                <span class="font-semibold">Correo:</span>
                <a
                  :href="`mailto:${COMPANY.email}`"
                  class="ml-1 text-brand-900 hover:text-accent-600 break-all"
                >
                  {{ COMPANY.email }}
                </a>
              </p>
              <p class="text-slate-700">
                <span class="font-semibold">Sede:</span> {{ COMPANY.headquarters }} (instalación en
                todo México)
              </p>
            </div>
          </div>

          <div class="lg:col-span-7">
            <QuoteBuilder />
          </div>
        </div>
      </div>
    </section>

    <ProjectModal
      :is-open="isModalOpen"
      :project="selectedProject"
      @close="closeProject"
    />
  </main>
</template>

<script setup lang="ts">
import { CLIENTS, FEATURED_CLIENTS } from '@/data/clients'
import CallToAction from '@/components/CallToAction.vue'
</script>

<template>
  <main>
    <!-- Encabezado -->
    <section class="bg-brand-950 text-white border-b border-brand-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <p class="text-xs font-bold uppercase tracking-widest text-accent-500">
          Trayectoria Comprobada
        </p>
        <h1 class="mt-2 text-3xl sm:text-5xl font-extrabold">
          Clientes comerciales que confían en nosotros
        </h1>
        <p class="mt-4 max-w-3xl text-slate-300 text-base sm:text-lg leading-relaxed">
          Salones de fiestas infantiles, restaurantes familiares y centros de entretenimiento con
          los que hemos colaborado en diseño, fabricación, remodelación y mantenimiento.
        </p>
      </div>
    </section>

    <!-- Clientes destacados con enlace web -->
    <section class="py-12 bg-surface border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-sm font-bold uppercase tracking-wider text-slate-600 mb-6">
          Socios Comerciales Destacados
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            v-for="client in FEATURED_CLIENTS"
            :key="client.id"
            :href="client.website || undefined"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-white border border-slate-200 rounded-md p-6 flex items-center gap-5 hover:border-brand-700 transition-colors group"
          >
            <div
              class="h-20 w-24 flex-shrink-0 border border-slate-100 rounded p-2 flex items-center justify-center bg-white"
            >
              <img
                :src="client.logo"
                :alt="`Logo de ${client.name}`"
                :width="client.width"
                :height="client.height"
                class="max-h-full max-w-full object-contain"
              />
            </div>
            <div>
              <h3 class="text-lg font-bold text-brand-900 group-hover:text-accent-600 transition-colors">
                {{ client.name }}
              </h3>
              <p v-if="client.website" class="mt-1 text-xs font-semibold text-slate-500">
                Visitar sitio web ↗
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Directorio completo de 23 clientes -->
    <section class="py-14 lg:py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-baseline justify-between gap-4 pb-6 border-b border-slate-200">
          <h2 class="text-2xl sm:text-3xl font-bold text-brand-900">
            Directorio de clientes ({{ CLIENTS.length }})
          </h2>
          <span class="text-xs uppercase tracking-wider font-semibold text-slate-500">
            Marcas equipadas
          </span>
        </div>

        <div class="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <component
            :is="client.website ? 'a' : 'div'"
            v-for="client in CLIENTS"
            :key="client.id"
            :href="client.website || undefined"
            :target="client.website ? '_blank' : undefined"
            :rel="client.website ? 'noopener noreferrer' : undefined"
            class="bg-white border border-slate-200 rounded-md p-4 flex flex-col items-center justify-between gap-3 hover:border-brand-700 transition-colors"
          >
            <div class="h-24 w-full flex items-center justify-center">
              <img
                :src="client.logo"
                :alt="`Logo de ${client.name}`"
                :width="client.width"
                :height="client.height"
                loading="lazy"
                class="max-h-full max-w-full object-contain"
              />
            </div>
            <p class="text-xs font-semibold text-slate-700 text-center leading-snug">
              {{ client.name }}
              <span v-if="client.website" class="text-accent-600 ml-0.5" aria-hidden="true">↗</span>
            </p>
          </component>
        </div>
      </div>
    </section>

    <CallToAction
      title="¿Te gustaría equipar tu próximo negocio con nosotros?"
      subtitle="Cuéntanos sobre tu local o proyecto y te preparamos una cotización directa de fábrica."
    />
  </main>
</template>

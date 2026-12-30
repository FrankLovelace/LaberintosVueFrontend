<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { COMPANY, buildWhatsAppUrl } from '@/data/company'

defineProps<{
  title?: string
  subtitle?: string
}>()
</script>

<template>
  <section class="bg-brand-900 text-white border-t border-brand-800">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"
    >
      <div class="max-w-2xl">
        <p class="text-xs font-bold uppercase tracking-wider text-accent-500">
          Fabricación Directa · Cobertura Nacional
        </p>
        <h2 class="text-3xl sm:text-4xl font-bold mt-2">
          {{ title || '¿Tienes un espacio comercial o salón por equipar?' }}
        </h2>
        <p class="mt-3 text-slate-200 text-base leading-relaxed">
          {{
            subtitle ||
            'Compártenos las medidas de tu local y el tipo de proyecto. Diseñamos, fabricamos desde Nuevo León e instalamos en cualquier ciudad de México.'
          }}
        </p>
      </div>

      <div class="flex flex-col sm:flex-row gap-3 flex-shrink-0">
        <RouterLink
          to="/contacto#cotizador"
          class="inline-flex items-center justify-center bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3.5 rounded text-sm transition-colors"
        >
          Solicitar Cotización
        </RouterLink>
        <a
          :href="buildWhatsAppUrl('Hola Laberintos Praderas, quisiera cotizar un proyecto.')"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center border border-white/30 hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded text-sm transition-colors tabular-nums"
        >
          WhatsApp {{ COMPANY.phoneDisplay }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { COMPANY, buildWhatsAppUrl } from '@/data/company'
import { SERVICE_LINES } from '@/data/services'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-brand-950 text-slate-300 border-t-4 border-accent-500">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- Marca -->
        <div class="space-y-4">
          <div class="inline-block bg-white rounded px-3 py-2">
            <img
              src="/media/brand/logo.webp"
              alt="Laberintos Praderas"
              class="h-14 w-auto object-contain"
            />
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">
            Fabricantes directos de laberintos infantiles, trampolines comerciales, zonas para bebés
            y canchas deportivas. Más de 10 años equipando negocios en toda la República Mexicana.
          </p>
        </div>

        <!-- Soluciones -->
        <div>
          <h3 class="text-white text-sm font-bold uppercase tracking-wider mb-4">
            Líneas de Fabricación
          </h3>
          <ul class="space-y-2.5 text-sm">
            <li v-for="service in SERVICE_LINES" :key="service.id">
              <RouterLink
                :to="`/servicios#${service.id}`"
                class="hover:text-white transition-colors"
              >
                {{ service.shortTitle }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Navegación -->
        <div>
          <h3 class="text-white text-sm font-bold uppercase tracking-wider mb-4">Empresa</h3>
          <ul class="space-y-2.5 text-sm">
            <li>
              <RouterLink to="/proyectos" class="hover:text-white transition-colors">
                Proyectos y Galería de Obra
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/clientes" class="hover:text-white transition-colors">
                Clientes Comerciales
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/sobre-nosotros" class="hover:text-white transition-colors">
                Sobre Nosotros
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/contacto#cotizador" class="hover:text-white transition-colors">
                Solicitar Cotización
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contacto directo -->
        <div>
          <h3 class="text-white text-sm font-bold uppercase tracking-wider mb-4">
            Atención Comercial
          </h3>
          <ul class="space-y-3 text-sm">
            <li>
              <span class="block text-xs uppercase tracking-wider text-slate-400">WhatsApp / Teléfono</span>
              <a
                :href="buildWhatsAppUrl('Hola, quisiera información para cotizar un proyecto.')"
                target="_blank"
                rel="noopener noreferrer"
                class="text-white font-semibold hover:text-accent-500 transition-colors tabular-nums"
              >
                {{ COMPANY.phoneDisplay }}
              </a>
            </li>
            <li>
              <span class="block text-xs uppercase tracking-wider text-slate-400">Correo</span>
              <a
                :href="`mailto:${COMPANY.email}`"
                class="text-white hover:text-accent-500 transition-colors break-all"
              >
                {{ COMPANY.email }}
              </a>
            </li>
            <li>
              <span class="block text-xs uppercase tracking-wider text-slate-400">Ubicación y Cobertura</span>
              <span class="text-slate-200">
                Sede en {{ COMPANY.headquarters }}. {{ COMPANY.coverage }}.
              </span>
            </li>
            <li>
              <a
                :href="COMPANY.facebookUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-slate-200 hover:text-white font-medium"
              >
                <span>Facebook: {{ COMPANY.facebookHandle }}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400"
      >
        <p>© {{ currentYear }} {{ COMPANY.name }}. Todos los derechos reservados.</p>
        <p>Fabricación directa en Nuevo León · Instalación en todo México</p>
      </div>
    </div>
  </footer>
</template>

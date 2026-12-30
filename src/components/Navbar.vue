<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { COMPANY, buildWhatsAppUrl } from '@/data/company'

defineOptions({
  name: 'MainNavbar',
})

const route = useRoute()
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Soluciones', to: '/servicios' },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Clientes', to: '/clientes' },
  { label: 'Nosotros', to: '/sobre-nosotros' },
  { label: 'Contacto', to: '/contacto' },
]

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
  },
)
</script>

<template>
  <header class="sticky top-0 z-40">
    <!-- Barra superior de utilidad B2B -->
    <div class="bg-brand-950 text-slate-200 border-b border-white/10">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs"
      >
        <p class="flex items-center gap-2 text-slate-300">
          <span class="inline-block w-1.5 h-1.5 bg-accent-500 rounded-sm"></span>
          <span>Sede en Nuevo León</span>
          <span class="text-slate-500">|</span>
          <span>Envíos e instalación en todo México</span>
        </p>

        <div class="hidden sm:flex items-center gap-5">
          <a
            :href="buildWhatsAppUrl('Hola, me interesa cotizar un proyecto con Laberintos Praderas.')"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-white transition-colors font-medium tabular-nums"
          >
            WhatsApp: {{ COMPANY.phoneDisplay }}
          </a>
          <span class="text-slate-600">|</span>
          <a
            :href="`mailto:${COMPANY.email}`"
            class="hover:text-white transition-colors"
          >
            {{ COMPANY.email }}
          </a>
        </div>
      </div>
    </div>

    <!-- Navegación principal -->
    <nav class="bg-white border-b border-slate-200 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <RouterLink
            to="/"
            class="flex items-center gap-3 focus:outline-none"
            aria-label="Ir al inicio de Laberintos Praderas"
          >
            <img
              src="/media/brand/logo.webp"
              alt="Laberintos Praderas"
              class="h-14 w-auto object-contain"
            />
          </RouterLink>

          <!-- Links escritorio -->
          <div class="hidden lg:flex items-center gap-7">
            <RouterLink
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              :class="[
                'text-sm font-semibold py-2 border-b-2 transition-colors',
                isActive(link.to)
                  ? 'border-accent-500 text-brand-900'
                  : 'border-transparent text-slate-700 hover:text-brand-900 hover:border-slate-300',
              ]"
            >
              {{ link.label }}
            </RouterLink>

            <RouterLink
              to="/contacto#cotizador"
              class="ml-2 inline-flex items-center justify-center bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors"
            >
              Solicitar Cotización
            </RouterLink>
          </div>

          <!-- Acciones móvil -->
          <div class="flex lg:hidden items-center gap-2">
            <RouterLink
              to="/contacto#cotizador"
              class="bg-accent-500 hover:bg-accent-600 text-white text-xs font-semibold px-3.5 py-2 rounded transition-colors"
            >
              Cotizar
            </RouterLink>
            <button
              type="button"
              @click="isMobileMenuOpen = !isMobileMenuOpen"
              class="p-2 rounded border border-slate-200 text-slate-700 hover:bg-slate-50"
              :aria-expanded="isMobileMenuOpen"
              aria-label="Abrir menú de navegación"
            >
              <svg
                v-if="!isMobileMenuOpen"
                class="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                v-else
                class="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Menú desplegable móvil -->
      <div v-if="isMobileMenuOpen" class="lg:hidden border-t border-slate-200 bg-white">
        <div class="px-4 py-3 space-y-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :class="[
              'block px-3 py-2.5 rounded text-sm font-semibold',
              isActive(link.to)
                ? 'bg-brand-50 text-brand-900 border-l-4 border-accent-500'
                : 'text-slate-700 hover:bg-slate-50',
            ]"
          >
            {{ link.label }}
          </RouterLink>

          <div class="pt-3 mt-2 border-t border-slate-200 space-y-2 text-xs text-slate-600 px-3">
            <a
              :href="buildWhatsAppUrl('Hola, me interesa cotizar un proyecto con Laberintos Praderas.')"
              target="_blank"
              rel="noopener noreferrer"
              class="block font-semibold text-brand-900 tabular-nums"
            >
              WhatsApp: {{ COMPANY.phoneDisplay }}
            </a>
            <a :href="`mailto:${COMPANY.email}`" class="block">
              {{ COMPANY.email }}
            </a>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

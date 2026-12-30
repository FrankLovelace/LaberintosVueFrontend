<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { COMPANY, buildWhatsAppUrl } from '@/data/company'
import QuoteBuilder from '@/components/QuoteBuilder.vue'

const route = useRoute()

const initialService = computed(() =>
  typeof route.query.servicio === 'string' ? route.query.servicio : undefined,
)
const initialProject = computed(() =>
  typeof route.query.proyecto === 'string' ? route.query.proyecto : undefined,
)
</script>

<template>
  <main>
    <!-- Encabezado -->
    <section class="bg-brand-950 text-white border-b border-brand-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <p class="text-xs font-bold uppercase tracking-widest text-accent-500">
          Atención Comercial Directa
        </p>
        <h1 class="mt-2 text-3xl sm:text-5xl font-extrabold">
          Solicita tu cotización o contáctanos
        </h1>
        <p class="mt-4 max-w-3xl text-slate-300 text-base sm:text-lg leading-relaxed">
          Atendemos proyectos nuevos, ampliaciones y mantenimiento desde nuestra sede en Nuevo León
          hacia cualquier estado de México.
        </p>
      </div>
    </section>

    <!-- Canales directos + Cotizador B2B -->
    <section id="cotizador" class="scroll-mt-24 py-14 lg:py-16 bg-surface">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <!-- Columna canales directos -->
          <div class="lg:col-span-5 space-y-4">
            <a
              :href="buildWhatsAppUrl('Hola Laberintos Praderas, quisiera solicitar una cotización.')"
              target="_blank"
              rel="noopener noreferrer"
              class="block bg-white border border-slate-200 rounded-md p-5 hover:border-brand-700 transition-colors"
            >
              <div class="flex items-start gap-4">
                <div
                  class="h-11 w-11 rounded bg-brand-900 text-white flex items-center justify-center flex-shrink-0"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill-rule="evenodd"
                      d="M18.426 5.574c-1.801-1.802-4.24-2.822-6.81-2.822S6.607 3.772 4.806 5.574C3.004 7.375 2 9.814 2 12.388c0 2.152.61 4.22 1.745 6.014l-1.74 6.002 6.16-1.723a11.75 11.75 0 005.659 1.488h.005c5.562 0 10.11-4.548 10.11-10.11 0-2.574-1.005-5.013-2.809-6.814zM11.615 22.11c-1.817 0-3.58-.52-5.11-1.485l-.36-.214-3.803 1.06 1.075-3.724-.238-.376A9.911 9.911 0 014.004 12.39c0-4.54 3.703-8.243 8.243-8.243 2.21 0 4.28.86 5.82 2.408 1.54 1.54 2.4 3.61 2.4 5.821 0 4.54-3.703 8.243-8.243 8.243a9.88 9.88 0 01-4.609-1.242zM16.94 14.34c-.21-.105-1.255-.62-1.45-.69-.195-.07-.336-.105-.477.105-.14.21-.548.69-.672.825-.124.135-.248.15-.477.045-.229-.105-.96-.354-1.83-.891-.679-.42-.99-.81-1.114-.99-.124-.18-.013-.285.09-.39.104-.104.23-.248.344-.373s.15-.21.226-.348c.075-.135.037-.258-.019-.363-.056-.105-.477-1.14-.654-1.56-.176-.42-.353-.363-.477-.363h-.405c-.14 0-.378.056-.573.284-.195.228-.75.735-.75 1.792s.768 2.085.873 2.22c.105.135 1.504 2.37 3.646 3.21.52.207.93.33 1.256.423.504.137.96.12 1.325.076.42-.056 1.255-.514 1.432-.99.176-.477.176-.885.124-.99-.052-.105-.14-.165-.291-.27z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-accent-600">
                    Canal más rápido
                  </p>
                  <h2 class="text-lg font-bold text-brand-900">WhatsApp Directo</h2>
                  <p class="text-sm font-semibold text-slate-700 mt-0.5 tabular-nums">
                    {{ COMPANY.phoneDisplay }}
                  </p>
                </div>
              </div>
            </a>

            <a
              :href="`mailto:${COMPANY.email}`"
              class="block bg-white border border-slate-200 rounded-md p-5 hover:border-brand-700 transition-colors"
            >
              <div class="flex items-start gap-4">
                <div
                  class="h-11 w-11 rounded bg-brand-900 text-white flex items-center justify-center flex-shrink-0"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div class="min-w-0">
                  <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Cotizaciones y planos
                  </p>
                  <h2 class="text-lg font-bold text-brand-900">Correo Electrónico</h2>
                  <p class="text-sm text-slate-700 mt-0.5 break-all">
                    {{ COMPANY.email }}
                  </p>
                </div>
              </div>
            </a>

            <a
              :href="COMPANY.facebookUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="block bg-white border border-slate-200 rounded-md p-5 hover:border-brand-700 transition-colors"
            >
              <div class="flex items-start gap-4">
                <div
                  class="h-11 w-11 rounded bg-brand-900 text-white flex items-center justify-center flex-shrink-0"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"
                    />
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Página oficial
                  </p>
                  <h2 class="text-lg font-bold text-brand-900">Facebook</h2>
                  <p class="text-sm text-slate-700 mt-0.5">{{ COMPANY.facebookHandle }} ↗</p>
                </div>
              </div>
            </a>

            <!-- Checklist útil para el cliente B2B -->
            <div class="bg-brand-900 text-white rounded-md p-6">
              <h3 class="text-base font-bold">
                ¿Qué nos ayuda a cotizar más rápido?
              </h3>
              <ul class="mt-3 space-y-2 text-sm text-slate-200">
                <li class="flex items-start gap-2">
                  <span class="mt-1.5 h-1.5 w-1.5 bg-accent-500 rounded-sm flex-shrink-0"></span>
                  <span>Medidas aproximadas del área disponible (largo, ancho y altura al techo).</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="mt-1.5 h-1.5 w-1.5 bg-accent-500 rounded-sm flex-shrink-0"></span>
                  <span>Fotos del espacio o plano sencillo si ya cuentas con local.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="mt-1.5 h-1.5 w-1.5 bg-accent-500 rounded-sm flex-shrink-0"></span>
                  <span>Ciudad y estado donde se realizará la instalación.</span>
                </li>
              </ul>
              <p class="mt-4 pt-3 border-t border-white/15 text-xs text-slate-300">
                Sede en {{ COMPANY.headquarters }} · Envíos e instalación en todo México.
              </p>
            </div>
          </div>

          <!-- Columna cotizador -->
          <div class="lg:col-span-7">
            <QuoteBuilder
              :initial-service="initialService"
              :initial-project="initialProject"
            />
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

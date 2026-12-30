<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { buildMailtoUrl, buildWhatsAppUrl } from '@/data/company'
import { SERVICE_LINES } from '@/data/services'

const props = defineProps<{
  initialService?: string
  initialProject?: string
}>()

const SERVICE_OPTIONS: string[] = [
  ...SERVICE_LINES.map((line) => line.shortTitle),
  'Remodelación o Mantenimiento',
  'Proyecto Integral (varias áreas)',
]

const SECTOR_OPTIONS: string[] = [
  'Salón de fiestas infantiles',
  'Restaurante / Franquicia',
  'Centro de entretenimiento / Plaza comercial',
  'Guardería / Colegio',
  'Club / Hotel / Otro negocio',
]

const resolveService = (val?: string): string => {
  if (val && SERVICE_OPTIONS.includes(val)) return val
  return SERVICE_OPTIONS[0] ?? 'Laberintos Modulares'
}

const selectedService = ref<string>(resolveService(props.initialService))
const selectedSector = ref<string>(SECTOR_OPTIONS[0] ?? 'Salón de fiestas infantiles')
const city = ref('')
const dimensions = ref('')
const contactName = ref('')
const notes = ref(
  props.initialProject ? `Me interesa un proyecto similar a: ${props.initialProject}.` : '',
)

watch(
  () => props.initialService,
  (val) => {
    if (val) selectedService.value = resolveService(val)
  },
)

watch(
  () => props.initialProject,
  (val) => {
    if (val) notes.value = `Me interesa un proyecto similar a: ${val}.`
  },
)

const formattedMessage = computed(() => {
  const lines = [
    'Hola Laberintos Praderas, solicito cotización para un proyecto:',
    `- Tipo de proyecto: ${selectedService.value}`,
    `- Giro del negocio: ${selectedSector.value}`,
  ]
  if (city.value.trim()) lines.push(`- Ciudad / Estado: ${city.value.trim()}`)
  if (dimensions.value.trim()) lines.push(`- Medidas aproximadas: ${dimensions.value.trim()}`)
  if (contactName.value.trim()) lines.push(`- Contacto / Empresa: ${contactName.value.trim()}`)
  if (notes.value.trim()) lines.push(`- Comentarios: ${notes.value.trim()}`)
  return lines.join('\n')
})

const whatsappHref = computed(() => buildWhatsAppUrl(formattedMessage.value))
const mailtoHref = computed(() =>
  buildMailtoUrl(`Cotización: ${selectedService.value}`, formattedMessage.value),
)
</script>

<template>
  <div class="bg-white border border-slate-200 rounded-md p-6 sm:p-8 shadow-sm">
    <div class="border-b border-slate-200 pb-4 mb-6">
      <p class="text-xs font-bold uppercase tracking-wider text-accent-600">
        Cotización Directa de Fábrica
      </p>
      <h3 class="text-2xl font-bold text-brand-900 mt-1">
        Prepara los datos de tu proyecto
      </h3>
      <p class="text-sm text-slate-600 mt-1">
        Completa estos datos básicos para agilizar tu cotización y envíalos directamente por
        WhatsApp o correo electrónico.
      </p>
    </div>

    <div class="space-y-5">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label for="qb-service" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Línea de proyecto
          </label>
          <select
            id="qb-service"
            v-model="selectedService"
            class="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-800/15"
          >
            <option v-for="option in SERVICE_OPTIONS" :key="option" :value="option">
              {{ option }}
            </option>
          </select>
        </div>

        <div>
          <label for="qb-sector" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Tipo de negocio
          </label>
          <select
            id="qb-sector"
            v-model="selectedSector"
            class="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-800/15"
          >
            <option v-for="option in SECTOR_OPTIONS" :key="option" :value="option">
              {{ option }}
            </option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label for="qb-city" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Ciudad y Estado
          </label>
          <input
            id="qb-city"
            v-model="city"
            type="text"
            placeholder="Ej. Monterrey, N.L. o Querétaro, Qro."
            class="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-800/15"
          />
        </div>

        <div>
          <label for="qb-dimensions" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Medidas aproximadas <span class="font-normal text-slate-400">(opcional)</span>
          </label>
          <input
            id="qb-dimensions"
            v-model="dimensions"
            type="text"
            placeholder="Ej. 8m x 5m, altura 4m"
            class="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-800/15"
          />
        </div>
      </div>

      <div>
        <label for="qb-name" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
          Tu nombre o empresa <span class="font-normal text-slate-400">(opcional)</span>
        </label>
        <input
          id="qb-name"
          v-model="contactName"
          type="text"
          placeholder="Ej. Carlos Méndez — Salón Alegría"
          class="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-800/15"
        />
      </div>

      <div>
        <label for="qb-notes" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
          Detalles adicionales <span class="font-normal text-slate-400">(opcional)</span>
        </label>
        <textarea
          id="qb-notes"
          v-model="notes"
          rows="3"
          placeholder="Indícanos si ya tienes local, fecha estimada de apertura o si requieres remodelación."
          class="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-800/15"
        ></textarea>
      </div>

      <div class="pt-2 flex flex-col sm:flex-row gap-3">
        <a
          :href="whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          class="flex-1 inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-5 py-3 rounded text-sm transition-colors"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill-rule="evenodd"
              d="M18.426 5.574c-1.801-1.802-4.24-2.822-6.81-2.822S6.607 3.772 4.806 5.574C3.004 7.375 2 9.814 2 12.388c0 2.152.61 4.22 1.745 6.014l-1.74 6.002 6.16-1.723a11.75 11.75 0 005.659 1.488h.005c5.562 0 10.11-4.548 10.11-10.11 0-2.574-1.005-5.013-2.809-6.814zM11.615 22.11c-1.817 0-3.58-.52-5.11-1.485l-.36-.214-3.803 1.06 1.075-3.724-.238-.376A9.911 9.911 0 014.004 12.39c0-4.54 3.703-8.243 8.243-8.243 2.21 0 4.28.86 5.82 2.408 1.54 1.54 2.4 3.61 2.4 5.821 0 4.54-3.703 8.243-8.243 8.243a9.88 9.88 0 01-4.609-1.242zM16.94 14.34c-.21-.105-1.255-.62-1.45-.69-.195-.07-.336-.105-.477.105-.14.21-.548.69-.672.825-.124.135-.248.15-.477.045-.229-.105-.96-.354-1.83-.891-.679-.42-.99-.81-1.114-.99-.124-.18-.013-.285.09-.39.104-.104.23-.248.344-.373s.15-.21.226-.348c.075-.135.037-.258-.019-.363-.056-.105-.477-1.14-.654-1.56-.176-.42-.353-.363-.477-.363h-.405c-.14 0-.378.056-.573.284-.195.228-.75.735-.75 1.792s.768 2.085.873 2.22c.105.135 1.504 2.37 3.646 3.21.52.207.93.33 1.256.423.504.137.96.12 1.325.076.42-.056 1.255-.514 1.432-.99.176-.477.176-.885.124-.99-.052-.105-.14-.165-.291-.27z"
              clip-rule="evenodd"
            />
          </svg>
          <span>Enviar por WhatsApp</span>
        </a>

        <a
          :href="mailtoHref"
          class="inline-flex items-center justify-center gap-2 border border-brand-900 text-brand-900 hover:bg-brand-50 font-semibold px-5 py-3 rounded text-sm transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span>Enviar por Correo</span>
        </a>
      </div>
    </div>
  </div>
</template>

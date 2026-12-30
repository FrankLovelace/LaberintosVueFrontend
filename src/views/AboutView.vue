<script setup lang="ts">
import { COMPANY } from '@/data/company'
import { PROCESS_STEPS } from '@/data/services'
import CallToAction from '@/components/CallToAction.vue'

const pillars = [
  {
    code: '01',
    title: 'Seguridad estructural en cada unión',
    description:
      'Cada tubo, red perimetral, anclaje y forro acolchado se instala pensando en la operación diaria intensiva y la protección de los niños. Cuidamos alturas, cerramientos y acabados sin puntos expuestos.',
    image: '/media/pillars/seguridad.webp',
    caption: 'Red perimetral y estructura acolchada en instalación comercial multinivel.',
  },
  {
    code: '02',
    title: 'Materiales de uso rudo y larga vida útil',
    description:
      'Trabajamos con estructura metálica PTR soldada, espuma de alta densidad, lona vinílica lavable no tóxica y mallas de alta resistencia para que tu equipo soporte años de uso continuo.',
    image: '/media/pillars/materiales.webp',
    caption: 'Detalle de rodillos y protecciones acolchadas de vinil uso rudo.',
  },
  {
    code: '03',
    title: 'Fabricación directa y cobertura nacional',
    description:
      'Desde nuestro taller en Nuevo León fabricamos sin intermediarios y viajamos para instalar en todo México. Además acompañamos a nuestros clientes con mantenimiento preventivo y remodelaciones.',
    image: '/media/pillars/instalacion.webp',
    caption: 'Proyecto comercial terminado listo para recibir familias.',
  },
]
</script>

<template>
  <main>
    <!-- Encabezado -->
    <section class="bg-brand-950 text-white border-b border-brand-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <p class="text-xs font-bold uppercase tracking-widest text-accent-500">
          Quiénes Somos
        </p>
        <h1 class="mt-2 text-3xl sm:text-5xl font-extrabold">
          Más de 10 años fabricando áreas de juego en México
        </h1>
        <p class="mt-4 max-w-3xl text-slate-300 text-base sm:text-lg leading-relaxed">
          Taller propio en Nuevo León, trato directo con el fabricante e instalaciones entregadas en
          salones, restaurantes y centros comerciales de todo el país.
        </p>
      </div>
    </section>

    <!-- Historia real -->
    <section class="py-14 lg:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-6">
            <figure class="border border-slate-200 rounded-md overflow-hidden bg-surface">
              <img
                src="/media/brand/founder.webp"
                alt="Equipo de Laberintos Praderas durante el armado e instalación de un laberinto infantil"
                width="1200"
                height="900"
                class="w-full h-auto block"
              />
              <figcaption class="px-4 py-3 text-xs text-slate-600 border-t border-slate-200">
                Armado e instalación en sitio — trabajo artesanal y estructural directo de nuestro
                equipo.
              </figcaption>
            </figure>
          </div>

          <div class="lg:col-span-6 space-y-5">
            <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
              Nuestra Historia
            </p>
            <h2 class="text-3xl sm:text-4xl font-bold text-brand-900">
              Experiencia directa de taller e instalación
            </h2>
            <p class="text-slate-700 leading-relaxed">
              <strong class="text-brand-900">{{ COMPANY.name }}</strong>, fundada por
              <strong class="text-brand-900">{{ COMPANY.founder }}</strong>, nació del oficio
              directo de construir espacios de juego seguros, duraderos y rentables para negocios
              familiares.
            </p>
            <p class="text-slate-700 leading-relaxed">
              Con más de <strong class="text-brand-900">10 años de experiencia</strong> en el
              sector, hemos perfeccionado el diseño y armado de laberintos modulares, camas de
              salto, zonas de estimulación temprana y canchas deportivas adaptándonos a cada local:
              columnas, techos bajos, esquinas o proyectos en dos niveles con mezzanine.
            </p>
            <p class="text-slate-700 leading-relaxed">
              Nuestra sede está en <strong class="text-brand-900">{{ COMPANY.headquarters }}</strong>,
              desde donde fabricamos y coordinamos envíos e instalaciones llave en mano en
              <strong class="text-brand-900">toda la República Mexicana</strong>.
            </p>

            <dl class="pt-5 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <dt class="text-xs uppercase tracking-wider text-slate-500 font-semibold">Sede</dt>
                <dd class="mt-1 font-bold text-brand-900">Nuevo León</dd>
              </div>
              <div>
                <dt class="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                  Alcance
                </dt>
                <dd class="mt-1 font-bold text-brand-900">Todo México</dd>
              </div>
              <div>
                <dt class="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                  Trato
                </dt>
                <dd class="mt-1 font-bold text-brand-900">Directo fábrica</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <!-- Estándares de construcción (fotografía real) -->
    <section class="py-16 bg-surface border-y border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl pb-8 border-b border-slate-200">
          <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
            Estándares de Trabajo
          </p>
          <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-brand-900">
            Nuestros pilares de fabricación
          </h2>
        </div>

        <div class="mt-10 space-y-12">
          <div
            v-for="(pillar, idx) in pillars"
            :key="pillar.code"
            class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-slate-200 rounded-md overflow-hidden"
          >
            <div :class="['lg:col-span-5', idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1']">
              <img
                :src="pillar.image"
                :alt="pillar.title"
                loading="lazy"
                class="w-full aspect-[16/11] object-cover block"
              />
            </div>
            <div
              :class="['lg:col-span-7 p-6 sm:p-8', idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2']"
            >
              <span class="text-xs font-bold text-accent-600 uppercase tracking-widest tabular-nums">
                PILAR {{ pillar.code }}
              </span>
              <h3 class="mt-2 text-2xl sm:text-3xl font-bold text-brand-900">
                {{ pillar.title }}
              </h3>
              <p class="mt-3 text-slate-700 leading-relaxed">
                {{ pillar.description }}
              </p>
              <p class="mt-4 text-xs text-slate-500 border-t border-slate-100 pt-3">
                {{ pillar.caption }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Resumen de proceso -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-brand-900">
          De la medida inicial a la entrega instalada
        </h2>
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            v-for="step in PROCESS_STEPS"
            :key="step.number"
            class="border border-slate-200 rounded-md p-5 bg-surface"
          >
            <span class="text-xl font-extrabold text-accent-600 tabular-nums">
              {{ step.number }}
            </span>
            <h3 class="mt-2 text-base font-bold text-brand-900">{{ step.title }}</h3>
            <p class="mt-1.5 text-sm text-slate-600 leading-relaxed">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <CallToAction />
  </main>
</template>

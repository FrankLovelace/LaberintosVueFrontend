export interface ServiceLine {
  id: string
  code: string
  title: string
  shortTitle: string
  summary: string
  description: string
  image: string
  secondaryImage?: string
  idealFor: string[]
  specs: string[]
  materials: string
}

export interface SectorItem {
  title: string
  detail: string
}

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export const SERVICE_LINES: ServiceLine[] = [
  {
    id: 'laberintos',
    code: '01',
    title: 'Laberintos Modulares y Remodelación',
    shortTitle: 'Laberintos Modulares',
    summary:
      'Diseño, fabricación a la medida, instalación y remodelación de estructuras infantiles multinivel para uso comercial rudo.',
    description:
      'Desarrollamos cada laberinto según las dimensiones, columnas y altura libre de tu local. Fabricamos directamente sin intermediarios y también damos mantenimiento preventivo, cambio de redes, forros y renovación completa a estructuras existentes.',
    image: '/media/services/laberintos.webp',
    secondaryImage: '/media/services/exterior.webp',
    idealFor: ['Salones de fiestas infantiles', 'Restaurantes familiares', 'Centros de entretenimiento'],
    specs: [
      'Diseño 100% adaptado a las medidas y distribución real de tu local.',
      'Estructura metálica con forro acolchado y protecciones de alto impacto.',
      'Integración de resbaladillas, puentes, túneles, rodillos y albercas de pelotas.',
      'Servicio de mantenimiento preventivo, sustitución de redes y remodelación integral.',
    ],
    materials: 'Tubería estructural protegida, espuma de alta densidad, lona vinílica uso rudo y red perimetral.',
  },
  {
    id: 'trampolines',
    code: '02',
    title: 'Áreas de Trampolines Comerciales',
    shortTitle: 'Áreas de Trampolines',
    summary:
      'Camas de salto comerciales individuales o interconectadas con estructura soldada en PTR y mallas de contención.',
    description:
      'Diseñamos jaulas y zonas de salto pensadas para operar con alto flujo de visitantes y máxima seguridad perimetral. Se pueden instalar de manera independiente o integradas dentro de un proyecto mayor con laberinto.',
    image: '/media/services/trampolines.webp',
    idealFor: ['Salones de eventos', 'Jump parks y plazas comerciales', 'Clubes deportivos'],
    specs: [
      'Estructuras fabricadas en PTR soldado de alta resistencia mecánica.',
      'Configuraciones a la medida: camas planas, inclinadas o módulos interconectados.',
      'Colchonetas perimetrales de alto impacto que cubren resortes y marcos.',
      'Mallas de protección de altura completa para operación segura.',
    ],
    materials: 'PTR estructural soldado, lona de salto comercial, resortes galvanizados y colchonetas de alto impacto.',
  },
  {
    id: 'bebes',
    code: '03',
    title: 'Zonas para Bebés y Estimulación Temprana',
    shortTitle: 'Zonas para Bebés',
    summary:
      'Espacios delimitados de baja altura con pisos y paredes acolchadas para los visitantes más pequeños.',
    description:
      'Creamos áreas seguras, higiénicas y visualmente atractivas que permiten a las familias con bebés disfrutar del negocio con tranquilidad, separadas del tráfico de niños mayores.',
    image: '/media/services/bebes.webp',
    idealFor: ['Salones infantiles', 'Guarderías y maternales', 'Restaurantes y áreas de espera'],
    specs: [
      'Pisos, postes y perímetros totalmente acolchados para amortiguar caídas.',
      'Albercas de pelotas, mini rampas de escalada, toboganes y figuras de fomi.',
      'Superficies hipoalergénicas, no tóxicas y de limpieza rápida entre eventos.',
      'Diseños compactos que aprovechan esquinas o espacios reducidos del local.',
    ],
    materials: 'Fomi y espuma de alta densidad, vinil lavable no tóxico y red de seguridad perimetral.',
  },
  {
    id: 'canchas',
    code: '04',
    title: 'Canchas Deportivas y Mezzanines',
    shortTitle: 'Canchas y Mezzanines',
    summary:
      'Construcción de canchas de fútbol rápido indoor/outdoor y mezzanines metálicos para aprovechar el espacio en dos niveles.',
    description:
      'Cuando el local requiere multiplicar el área útil, fabricamos estructuras metálicas y mezzanines que permiten instalar canchas deportivas en planta alta o baja, completamente cercadas y listas para juego continuo.',
    image: '/media/services/canchas.webp',
    secondaryImage: '/media/services/cancha-pasto.webp',
    idealFor: ['Salones de fiestas', 'Colegios y escuelas', 'Centros recreativos y deportivos'],
    specs: [
      'Construcción de mezzanines metálicos para aprovechamiento en dos niveles.',
      'Instalación de pasto sintético deportivo de alta durabilidad y marcaje.',
      'Porterías y cerramientos perimetrales fabricados a la medida del espacio.',
      'Redes superiores y laterales de protección para interior o exterior.',
    ],
    materials: 'Estructura de acero y mezzanine metálico, pasto sintético uso rudo y red deportiva de contención.',
  },
]

export const SECTORS: SectorItem[] = [
  {
    title: 'Salones de Fiestas Infantiles',
    detail: 'Áreas completas que combinan laberinto, trampolines, cancha y zona de bebés.',
  },
  {
    title: 'Restaurantes y Franquicias',
    detail: 'Espacios seguros y compactos que aumentan la permanencia familiar en el local.',
  },
  {
    title: 'Centros de Entretenimiento',
    detail: 'Estructuras multinivel de gran capacidad diseñadas para operación diaria intensiva.',
  },
  {
    title: 'Guarderías, Colegios y Clubes',
    detail: 'Zonas de estimulación temprana, canchas cercadas y juegos para interior o exterior.',
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Medidas y Diagnóstico',
    description:
      'Revisamos las dimensiones de tu espacio (largo, ancho, altura libre y columnas) y el tipo de negocio para aprovechar cada metro cuadrado.',
  },
  {
    number: '02',
    title: 'Propuesta a la Medida',
    description:
      'Definimos la distribución de juegos, colores y alcance de materiales junto con una cotización clara y tiempos de entrega.',
  },
  {
    number: '03',
    title: 'Fabricación Directa',
    description:
      'Construimos las estructuras, forros y módulos en nuestro taller en Nuevo León sin intermediarios, cuidando soldadura, acabados y seguridad.',
  },
  {
    number: '04',
    title: 'Instalación en Todo México',
    description:
      'Trasladamos e instalamos el equipo en tu ciudad listo para operar, además de ofrecer mantenimiento preventivo y remodelaciones futuras.',
  },
]

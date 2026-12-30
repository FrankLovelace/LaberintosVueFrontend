export interface ProjectImage {
  src: string
  width: number
  height: number
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  scope: string
  description: string
  clientName: string
  clientLogo: string | null
  images: ProjectImage[]
}

export const PROJECTS: ProjectItem[] = [
  {
    "id": "cancha-futbol-drilokids",
    "title": "Fabricación de Cancha de Futbol",
    "category": "Canchas y Mezzanines",
    "scope": "Estructura metálica en dos niveles y cancha de fútbol rápido",
    "description": "Optimizamos tu espacio al máximo con la construcción de estructuras metálicas y mezzanines, creando áreas de juego y deportivas en dos niveles. Nos especializamos en la instalación de canchas de fútbol rápido, transformando cualquier local en un centro de acción.",
    "clientName": "DriloKids",
    "clientLogo": "/media/clients/drilokids.webp",
    "images": [
      {
        "src": "/media/projects/cancha-futbol-drilokids-1.webp",
        "width": 1400,
        "height": 1050
      }
    ]
  },
  {
    "id": "remodelacion-laberinto-drilokids",
    "title": "Remodelación de Laberinto",
    "category": "Laberintos Modulares",
    "scope": "Remodelación integral de estructura principal y protecciones",
    "description": "Incluso los mejores espacios de juego necesitan evolucionar. DriloKids nos confió la importante tarea de revitalizar su área de juego principal, con el objetivo de modernizar la experiencia, potenciar la seguridad y maximizar la diversión para una nueva generación de visitantes. Este proyecto de remodelación integral es un ejemplo perfecto de cómo podemos darle una segunda vida a una instalación existente.",
    "clientName": "DriloKids",
    "clientLogo": "/media/clients/drilokids.webp",
    "images": [
      {
        "src": "/media/projects/remodelacion-laberinto-drilokids-1.webp",
        "width": 1400,
        "height": 1050
      }
    ]
  },
  {
    "id": "bebes-trampolin-racing-kids",
    "title": "Área de bebés y cama de salto",
    "category": "Áreas Combinadas",
    "scope": "Integración de zona de bebés, trampolines y laberinto a medida",
    "description": "Para Racing Kids, creamos una solución de entretenimiento completa que combina la energía de las camas de salto con la exploración de un laberinto. El diseño se adaptó cuidadosamente al espacio disponible, incluyendo las columnas estructurales del edificio, para crear un flujo de juego natural y seguro. Este proyecto demuestra nuestra capacidad para integrar múltiples tipos de juego en un solo diseño cohesivo y brandeado.",
    "clientName": "Racing Kids",
    "clientLogo": "/media/clients/racing-kids.webp",
    "images": [
      {
        "src": "/media/projects/bebes-trampolin-racing-kids-1.webp",
        "width": 1400,
        "height": 1054
      }
    ]
  },
  {
    "id": "area-bebes-castillito",
    "title": "Remodelación del área de bebés",
    "category": "Zonas para Bebés",
    "scope": "Remodelación completa de área de estimulación temprana",
    "description": "Este proyecto de remodelación transformó por completo el área de bebés, convirtiéndola en un espacio vibrante y lleno de actividades seguras. El diseño compacto integra una alberca de pelotas, una mini rampa de escalada y un tobogán, todo a baja altura y sobre un piso acolchado. Con materiales suaves y no tóxicos, la nueva zona de Castillito ofrece un entorno de estimulación temprana de primer nivel para sus clientes.",
    "clientName": "Castillito Fiestas Infantiles",
    "clientLogo": "/media/clients/castillito.webp",
    "images": [
      {
        "src": "/media/projects/area-bebes-castillito-1.webp",
        "width": 1315,
        "height": 942
      },
      {
        "src": "/media/projects/area-bebes-castillito-2.webp",
        "width": 1400,
        "height": 1050
      },
      {
        "src": "/media/projects/area-bebes-castillito-3.webp",
        "width": 1400,
        "height": 1050
      }
    ]
  }
]

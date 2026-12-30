export interface ClientItem {
  id: number
  name: string
  logo: string
  website: string | null
  featured: boolean
  width: number
  height: number
}

export const CLIENTS: ClientItem[] = [
  {
    "id": 9,
    "name": "Rincón de la Jirafa",
    "logo": "/media/clients/rincon-de-la-jirafa.webp",
    "website": "https://rincondelajirafa.com.mx/",
    "featured": true,
    "width": 225,
    "height": 225
  },
  {
    "id": 10,
    "name": "Sirloin Stockade MTY",
    "logo": "/media/clients/sirloin-stockademty.webp",
    "website": "https://sirloinstockade.mx/",
    "featured": true,
    "width": 225,
    "height": 225
  },
  {
    "id": 7,
    "name": "TomaReto",
    "logo": "/media/clients/tomareto.webp",
    "website": "https://www.fiestatomareto.com/",
    "featured": true,
    "width": 360,
    "height": 143
  },
  {
    "id": 11,
    "name": "Bombastic",
    "logo": "/media/clients/bombastic.webp",
    "website": null,
    "featured": false,
    "width": 360,
    "height": 360
  },
  {
    "id": 12,
    "name": "Bubblegum",
    "logo": "/media/clients/bubblegum.webp",
    "website": null,
    "featured": false,
    "width": 360,
    "height": 360
  },
  {
    "id": 13,
    "name": "Castillito Fiestas Infantiles",
    "logo": "/media/clients/castillito.webp",
    "website": null,
    "featured": false,
    "width": 228,
    "height": 78
  },
  {
    "id": 14,
    "name": "Chiquilandia",
    "logo": "/media/clients/chiquilandia.webp",
    "website": null,
    "featured": false,
    "width": 250,
    "height": 250
  },
  {
    "id": 15,
    "name": "Crazy Party",
    "logo": "/media/clients/crazy-party.webp",
    "website": null,
    "featured": false,
    "width": 360,
    "height": 360
  },
  {
    "id": 16,
    "name": "Cubikuadry",
    "logo": "/media/clients/cubikuadry.webp",
    "website": null,
    "featured": false,
    "width": 225,
    "height": 225
  },
  {
    "id": 17,
    "name": "Cubos",
    "logo": "/media/clients/cubos.webp",
    "website": null,
    "featured": false,
    "width": 225,
    "height": 225
  },
  {
    "id": 18,
    "name": "DivertiPelos",
    "logo": "/media/clients/divertipelos.webp",
    "website": null,
    "featured": false,
    "width": 324,
    "height": 324
  },
  {
    "id": 19,
    "name": "Divertycolor",
    "logo": "/media/clients/divertycolor.webp",
    "website": null,
    "featured": false,
    "width": 224,
    "height": 225
  },
  {
    "id": 20,
    "name": "Divertyfiestas",
    "logo": "/media/clients/divertyfiestas.webp",
    "website": null,
    "featured": false,
    "width": 225,
    "height": 225
  },
  {
    "id": 21,
    "name": "DriloKids",
    "logo": "/media/clients/drilokids.webp",
    "website": null,
    "featured": false,
    "width": 225,
    "height": 225
  },
  {
    "id": 22,
    "name": "Festeja2 (antes Tuttifrutti)",
    "logo": "/media/clients/festeja2.webp",
    "website": null,
    "featured": false,
    "width": 360,
    "height": 360
  },
  {
    "id": 24,
    "name": "Geeno",
    "logo": "/media/clients/geeno.webp",
    "website": null,
    "featured": false,
    "width": 360,
    "height": 360
  },
  {
    "id": 25,
    "name": "Kids&Kids",
    "logo": "/media/clients/kids-kids.webp",
    "website": null,
    "featured": false,
    "width": 225,
    "height": 225
  },
  {
    "id": 26,
    "name": "Koko Bongo",
    "logo": "/media/clients/koko-bongo.webp",
    "website": null,
    "featured": false,
    "width": 225,
    "height": 225
  },
  {
    "id": 27,
    "name": "Lollipop",
    "logo": "/media/clients/lollipop.webp",
    "website": null,
    "featured": false,
    "width": 200,
    "height": 98
  },
  {
    "id": 28,
    "name": "PaninosLand",
    "logo": "/media/clients/paninosland.webp",
    "website": null,
    "featured": false,
    "width": 150,
    "height": 150
  },
  {
    "id": 29,
    "name": "Racing Kids",
    "logo": "/media/clients/racing-kids.webp",
    "website": null,
    "featured": false,
    "width": 225,
    "height": 225
  },
  {
    "id": 30,
    "name": "Rhinos",
    "logo": "/media/clients/rhinos.webp",
    "website": null,
    "featured": false,
    "width": 225,
    "height": 225
  },
  {
    "id": 32,
    "name": "TicTacToe",
    "logo": "/media/clients/tictactoe.webp",
    "website": null,
    "featured": false,
    "width": 360,
    "height": 360
  }
]

export const FEATURED_CLIENTS = CLIENTS.filter((client) => client.featured)

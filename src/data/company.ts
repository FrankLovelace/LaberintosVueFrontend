export const COMPANY = {
  name: 'Laberintos Praderas',
  founder: 'Mario Alberto Gallegos Gamboa',
  experienceYears: '10+',
  headquarters: 'Nuevo León, México',
  coverage: 'Cobertura e instalación en todo México',
  phoneDisplay: '+52 81 2864 8379',
  whatsappNumber: '528128648379',
  email: 'mario.a.gallegos@hotmail.com',
  facebookHandle: '@LaberintosPraderas',
  facebookUrl: 'https://www.facebook.com/people/Laberintos-Praderas/100057533864298/',
} as const

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${COMPANY.whatsappNumber}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

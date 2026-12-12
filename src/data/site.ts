/**
 * Informações institucionais VERIFICADAS (fonte: perfil oficial no Instagram).
 * Não acrescente endereço, e-mail, OAB ou dados não confirmados pelo escritório.
 */
const WHATSAPP_NUMBER = '5522999898844'
const WHATSAPP_MESSAGE = 'Olá! Gostaria de obter informações sobre atendimento com a Faria & Mariotti Advogados.'

export const SITE = {
  name: 'Faria & Mariotti Advogados',
  signature: { primary: 'Faria & Mariotti', secondary: 'Advogados' },
  referenceLawyer: 'Luiz Claudio Faria Souza',
  foundedYear: 2013,
  url: __SITE_URL__,
  demoMode: __DEMO_MODE__,
  whatsapp: {
    display: '(22) 99989-8844',
    number: WHATSAPP_NUMBER,
    url: `https://wa.me/${WHATSAPP_NUMBER}`,
    urlWithMessage: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  },
  instagram: {
    handle: '@fariaemariotti_advogados',
    url: 'https://www.instagram.com/fariaemariotti_advogados/',
  },
  regions: [
    { name: 'Cabo Frio', coords: '22°53′ S · 42°01′ W', lat: -22.879, lon: -42.019 },
    { name: 'Armação dos Búzios', coords: '22°45′ S · 41°53′ W', lat: -22.747, lon: -41.882 },
    { name: 'Rio das Ostras', coords: '22°32′ S · 41°57′ W', lat: -22.527, lon: -41.945 },
  ],
  agency: { name: 'Odria Agency', url: 'https://www.odriaagency.com' },
} as const

export type NavItem = { label: string; to: string; section?: string }

export const NAV: NavItem[] = [
  { label: 'Início', to: '/', section: 'inicio' },
  { label: 'O Escritório', to: '/#escritorio', section: 'escritorio' },
  { label: 'Áreas de Atuação', to: '/#areas', section: 'areas' },
  { label: 'Equipe', to: '/#equipe', section: 'equipe' },
  { label: 'Artigos', to: '/artigos', section: 'artigos' },
  { label: 'Contato', to: '/#contato', section: 'contato' },
]

/**
 * Fotografias editoriais (Unsplash License), otimizadas em WebP e servidas localmente.
 * Substituir por fotografias oficiais do escritório quando disponíveis.
 */
export type Img = { base: string; widths: number[]; alt: string; ratio?: number }

const img = (file: string, widths: number[], alt: string, ratio?: number): Img => ({
  base: `/images/${file}`,
  widths,
  alt,
  ratio,
})

export const IMAGES = {
  hero: img('hero-biblioteca', [960, 1600, 2400], 'Biblioteca jurídica clássica com bustos em mármore e estantes de madeira escura', 1.5),
  office: img('escritorio-estante', [800, 1400], 'Estante de madeira com livros encadernados em couro'),
  libraryWarm: img('biblioteca-quente', [960, 1800], 'Biblioteca com estantes iluminadas em tons quentes'),
  previdenciario: img('previdenciario', [800, 1400], 'Documentos, formulários e calculadora sobre a mesa'),
  trabalhista: img('trabalhista', [800, 1400], 'Profissionais em obra vistos do alto'),
  consumidor: img('consumidor', [800, 1400], 'Pessoa realizando compra pela internet com cartão'),
  coast: img('litoral', [960, 1800], 'Onda do mar ao entardecer — imagem ilustrativa'),
  calmSea: img('mar-calmo', [800, 1400], 'Mar calmo ao amanhecer — imagem ilustrativa'),
  signing: img('assinatura', [800, 1400], 'Mão assinando documento com caneta'),
  drafting: img('projeto', [800, 1400], 'Profissional trabalhando sobre pranchetas e projetos'),
  storePayment: img('compra-loja', [800, 1400], 'Pagamento em balcão de loja'),
} satisfies Record<string, Img>

export type ImageKey = keyof typeof IMAGES

export const srcSet = (i: Img) => i.widths.map((w) => `${i.base}-${w}.webp ${w}w`).join(', ')
export const src = (i: Img, w?: number) => `${i.base}-${w ?? i.widths[Math.min(1, i.widths.length - 1)]}.webp`

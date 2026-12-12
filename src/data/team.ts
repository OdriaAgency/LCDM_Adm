/**
 * Estrutura da equipe jurídica. Preencha somente com dados oficiais validados
 * pelo escritório (fotografia, número de inscrição na OAB, formação e biografia).
 */
export type Member = {
  name: string
  role: string
  initials: string
  reference?: boolean
  photo?: string // ex.: '/images/equipe/luiz-claudio.webp'
  oab?: string // ex.: 'OAB/RJ 000.000'
  bio?: string
}

export const TEAM: Member[] = [
  {
    name: 'Luiz Claudio Faria Souza',
    role: 'Advogado',
    initials: 'LC',
    reference: true,
  },
]

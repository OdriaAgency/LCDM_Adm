import { Compass, Eye, HeartHandshake, ShieldCheck, type LucideIcon } from 'lucide-react'

export const PRINCIPLES: { title: string; text: string; icon: LucideIcon }[] = [
  { title: 'Ética profissional', icon: ShieldCheck, text: 'Conduta orientada pelo Código de Ética e Disciplina da OAB e pelo respeito ao cliente em todas as etapas da relação profissional.' },
  { title: 'Atendimento humanizado', icon: HeartHandshake, text: 'Escuta atenta e consideração pelas circunstâncias pessoais de quem procura orientação jurídica.' },
  { title: 'Transparência na comunicação', icon: Eye, text: 'Informações claras e em linguagem acessível, sem promessas de resultado e com realismo sobre cada situação.' },
  { title: 'Responsabilidade jurídica', icon: Compass, text: 'Análise cuidadosa, fundamentada na legislação e na documentação apresentada, antes de qualquer orientação.' },
]

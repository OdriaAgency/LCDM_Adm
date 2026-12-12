import { Briefcase, Landmark, ShoppingBag, type LucideIcon } from 'lucide-react'
import type { ImageKey } from './images'

export type Area = {
  slug: string
  number: string
  title: string
  short: string
  icon: LucideIcon
  image: ImageKey
  card: string
  lead: string
  intro: string[]
  topics: { title: string; text: string }[]
  documents: string[]
  articleSlug?: string
}

export const AREAS: Area[] = [
  {
    slug: 'direito-previdenciario',
    number: '01',
    title: 'Direito Previdenciário',
    short: 'Previdenciário',
    icon: Landmark,
    image: 'previdenciario',
    card: 'Orientação jurídica relacionada aos direitos previdenciários, benefícios do INSS, aposentadorias e pensões.',
    lead: 'Informações sobre benefícios administrados pelo INSS, aposentadorias, pensões e os principais pontos a observar na vida previdenciária.',
    intro: [
      'O Direito Previdenciário trata das relações entre os segurados e a Previdência Social, regulando o acesso a benefícios como aposentadorias, pensões, auxílios e salário-maternidade. No Regime Geral de Previdência Social, esses benefícios são administrados pelo Instituto Nacional do Seguro Social (INSS).',
      'As regras previdenciárias passaram por mudanças significativas com a Emenda Constitucional nº 103/2019, que estabeleceu novos requisitos e regras de transição. Por isso, cada situação deve ser analisada a partir do histórico contributivo e das particularidades de cada segurado.',
    ],
    topics: [
      { title: 'Aposentadorias', text: 'Requisitos de idade, tempo de contribuição e regras de transição aplicáveis a cada segurado.' },
      { title: 'Benefícios por incapacidade', text: 'Benefício por incapacidade temporária e aposentadoria por incapacidade permanente, que dependem de avaliação pericial.' },
      { title: 'Pensão por morte', text: 'Benefício destinado aos dependentes do segurado, conforme as condições previstas na legislação.' },
      { title: 'Salário-maternidade', text: 'Benefício devido em razão de parto, adoção ou guarda judicial para fins de adoção, observados os requisitos legais.' },
      { title: 'Benefício assistencial (BPC/LOAS)', text: 'Benefício previsto na Lei nº 8.742/1993 para pessoa idosa ou com deficiência em situação de vulnerabilidade, operacionalizado pelo INSS.' },
      { title: 'Revisões e indeferimentos', text: 'Análise de decisões administrativas e de informações registradas no Cadastro Nacional de Informações Sociais (CNIS).' },
    ],
    documents: [
      'Documento de identificação com foto e CPF',
      'Comprovante de residência',
      'Extrato do CNIS, disponível no portal ou aplicativo Meu INSS',
      'Carteira de Trabalho e Previdência Social (física ou digital)',
      'Carta de concessão ou de indeferimento, quando houver',
      'Laudos, exames e atestados médicos, em casos de incapacidade',
    ],
    articleSlug: 'principais-beneficios-previdenciarios',
  },
  {
    slug: 'direito-trabalhista',
    number: '02',
    title: 'Direito Trabalhista',
    short: 'Trabalhista',
    icon: Briefcase,
    image: 'trabalhista',
    card: 'Orientação e acompanhamento jurídico em questões relacionadas às relações de trabalho e aos direitos trabalhistas.',
    lead: 'Informações sobre as relações de trabalho, os direitos previstos na Constituição Federal e na CLT e os prazos para buscá-los.',
    intro: [
      'O Direito do Trabalho regula as relações entre empregados e empregadores, estabelecendo direitos e deveres para ambas as partes. Suas principais fontes são a Constituição Federal, especialmente o artigo 7º, e a Consolidação das Leis do Trabalho (CLT).',
      'Questões como registro do contrato, jornada, remuneração, férias, FGTS e verbas rescisórias exigem atenção à documentação e aos prazos legais, que são determinantes para o exercício dos direitos trabalhistas.',
    ],
    topics: [
      { title: 'Registro e vínculo de emprego', text: 'Anotação do contrato na Carteira de Trabalho e reconhecimento da relação de emprego.' },
      { title: 'Jornada e horas extras', text: 'Limites da jornada, intervalos, trabalho em horário extraordinário e adicional noturno.' },
      { title: 'Verbas rescisórias', text: 'Saldo de salário, aviso prévio, férias, 13º salário e FGTS no encerramento do contrato.' },
      { title: 'FGTS', text: 'Depósitos mensais na conta vinculada do trabalhador e hipóteses de movimentação.' },
      { title: 'Adicionais', text: 'Insalubridade, periculosidade e outras parcelas previstas em lei ou em norma coletiva.' },
      { title: 'Ambiente de trabalho', text: 'Questões relacionadas à saúde, segurança e respeito no ambiente de trabalho.' },
    ],
    documents: [
      'Documento de identificação com foto e CPF',
      'Carteira de Trabalho (física ou digital)',
      'Contracheques e comprovantes de pagamento',
      'Termo de rescisão do contrato, quando houver',
      'Extrato do FGTS',
      'Registros de ponto, mensagens e outros documentos relacionados ao trabalho',
    ],
    articleSlug: 'direitos-nas-relacoes-de-trabalho',
  },
  {
    slug: 'direito-do-consumidor',
    number: '03',
    title: 'Direito do Consumidor',
    short: 'Consumidor',
    icon: ShoppingBag,
    image: 'consumidor',
    card: 'Atuação em questões relacionadas às relações de consumo e à proteção dos direitos do consumidor.',
    lead: 'Informações sobre as relações de consumo e os direitos assegurados pelo Código de Defesa do Consumidor.',
    intro: [
      'O Código de Defesa do Consumidor (Lei nº 8.078/1990) estabelece normas de proteção nas relações entre consumidores e fornecedores de produtos e serviços, reconhecendo a vulnerabilidade do consumidor no mercado de consumo.',
      'Direitos como o acesso à informação adequada, a proteção contra práticas abusivas e a reparação de danos aplicam-se tanto às compras presenciais quanto às realizadas pela internet, por telefone ou fora do estabelecimento comercial.',
    ],
    topics: [
      { title: 'Produtos com vício ou defeito', text: 'Prazos para reclamação e alternativas previstas no CDC quando o problema não é solucionado.' },
      { title: 'Compras pela internet', text: 'Direito de arrependimento, informações obrigatórias e regras do comércio eletrônico.' },
      { title: 'Cobranças indevidas', text: 'Cobranças de valores não reconhecidos e práticas de cobrança abusivas.' },
      { title: 'Serviços essenciais', text: 'Questões envolvendo serviços como energia, água, telefonia e internet.' },
      { title: 'Contratos bancários', text: 'Tarifas, contratos e operações financeiras nas relações de consumo.' },
      { title: 'Negativação indevida', text: 'Inscrição em cadastros de proteção ao crédito sem fundamento.' },
    ],
    documents: [
      'Documento de identificação com foto e CPF',
      'Notas fiscais, recibos ou comprovantes de pagamento',
      'Contrato, termos de uso ou oferta do produto ou serviço',
      'Protocolos de atendimento e reclamações registradas',
      'Conversas, e-mails e capturas de tela relacionadas ao caso',
      'Fotografias do produto, quando for o caso',
    ],
    articleSlug: 'direitos-do-consumidor-compras-internet',
  },
]

export const getArea = (slug?: string) => AREAS.find((a) => a.slug === slug)

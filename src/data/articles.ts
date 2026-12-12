import type { ImageKey } from './images'

/**
 * ARTIGOS DEMONSTRATIVOS — conteúdo informativo sujeito à revisão jurídica
 * do escritório antes de qualquer publicação oficial.
 */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id: string }
  | { type: 'ul'; items: string[] }
  | { type: 'callout'; text: string }

export type Article = {
  slug: string
  title: string
  excerpt: string
  category: 'Previdenciário' | 'Trabalhista' | 'Consumidor'
  areaSlug: string
  image: ImageKey
  publishedAt: string // ISO
  readingMinutes: number
  draft: boolean
  body: Block[]
}

export const ARTICLES: Article[] = [
  {
    slug: 'principais-beneficios-previdenciarios',
    title: 'Entenda os principais benefícios previdenciários',
    excerpt: 'Aposentadorias, benefícios por incapacidade, pensão por morte e salário-maternidade: um panorama dos benefícios do Regime Geral de Previdência Social.',
    category: 'Previdenciário',
    areaSlug: 'direito-previdenciario',
    image: 'signing',
    publishedAt: '2026-11-24',
    readingMinutes: 6,
    draft: true,
    body: [
      { type: 'p', text: 'O Regime Geral de Previdência Social (RGPS) reúne os trabalhadores da iniciativa privada, os contribuintes individuais, os segurados facultativos e outros grupos previstos em lei. Os benefícios desse regime são administrados pelo Instituto Nacional do Seguro Social (INSS) e dependem do cumprimento de requisitos específicos.' },
      { type: 'p', text: 'Conhecer os principais benefícios ajuda o segurado a organizar sua documentação e a compreender quais informações são relevantes para a análise de cada situação.' },
      { type: 'h2', id: 'aposentadorias', text: 'Aposentadorias' },
      { type: 'p', text: 'A Emenda Constitucional nº 103/2019, conhecida como Reforma da Previdência, alterou os requisitos de idade e de tempo de contribuição para a aposentadoria e criou regras de transição para quem já contribuía antes de sua entrada em vigor.' },
      { type: 'p', text: 'Por esse motivo, segurados com históricos semelhantes podem estar submetidos a regras diferentes. A análise do histórico contributivo, registrado no Cadastro Nacional de Informações Sociais (CNIS), é o ponto de partida para identificar as possibilidades aplicáveis.' },
      { type: 'h2', id: 'incapacidade', text: 'Benefícios por incapacidade' },
      { type: 'p', text: 'O benefício por incapacidade temporária (antigo auxílio-doença) e a aposentadoria por incapacidade permanente (antiga aposentadoria por invalidez) destinam-se ao segurado impossibilitado de exercer sua atividade. Em regra, exigem a qualidade de segurado, o cumprimento de carência — com exceções previstas em lei — e a comprovação da incapacidade por perícia médica.' },
      { type: 'h2', id: 'pensao', text: 'Pensão por morte' },
      { type: 'p', text: 'A pensão por morte é devida aos dependentes do segurado falecido. A legislação define quem pode ser considerado dependente, a ordem entre eles e as regras de duração do benefício, que variam conforme as circunstâncias de cada caso.' },
      { type: 'h2', id: 'outros', text: 'Outros benefícios' },
      { type: 'ul', items: [
        '**Salário-maternidade:** devido em razão de parto, adoção ou guarda judicial para fins de adoção.',
        '**Auxílio-acidente:** de natureza indenizatória, devido quando há redução da capacidade para o trabalho habitual após consolidação de lesões.',
        '**Benefício de Prestação Continuada (BPC/LOAS):** benefício assistencial previsto na Lei nº 8.742/1993, que não exige contribuição e se destina à pessoa idosa ou com deficiência em situação de vulnerabilidade.',
      ] },
      { type: 'h2', id: 'documentos', text: 'A importância da documentação' },
      { type: 'p', text: 'Manter atualizados o extrato do CNIS, a Carteira de Trabalho, os comprovantes de contribuição e, quando for o caso, a documentação médica facilita a análise de qualquer pedido. O extrato do CNIS pode ser consultado pelo portal ou aplicativo Meu INSS.' },
      { type: 'callout', text: 'Este conteúdo tem caráter exclusivamente informativo e não substitui a análise individualizada de cada situação por um profissional habilitado.' },
    ],
  },
  {
    slug: 'direitos-nas-relacoes-de-trabalho',
    title: 'Conheça seus direitos nas relações de trabalho',
    excerpt: 'Jornada, férias, 13º salário, FGTS e prazos: os direitos trabalhistas previstos na Constituição Federal e na CLT.',
    category: 'Trabalhista',
    areaSlug: 'direito-trabalhista',
    image: 'drafting',
    publishedAt: '2026-11-10',
    readingMinutes: 5,
    draft: true,
    body: [
      { type: 'p', text: 'A Constituição Federal, em seu artigo 7º, e a Consolidação das Leis do Trabalho (CLT) asseguram um conjunto de direitos aos trabalhadores com vínculo de emprego. Conhecê-los é essencial para acompanhar a regularidade da relação de trabalho.' },
      { type: 'h2', id: 'registro', text: 'Registro do contrato' },
      { type: 'p', text: 'O contrato de trabalho deve ser anotado na Carteira de Trabalho, hoje disponível também em formato digital. O registro garante o acesso a direitos trabalhistas e previdenciários e serve de referência para o histórico profissional do trabalhador.' },
      { type: 'h2', id: 'jornada', text: 'Jornada de trabalho' },
      { type: 'p', text: 'A Constituição estabelece duração do trabalho normal não superior a oito horas diárias e quarenta e quatro semanais, facultada a compensação de horários na forma da lei ou de norma coletiva. O trabalho extraordinário deve ser remunerado com adicional de, no mínimo, cinquenta por cento sobre a hora normal.' },
      { type: 'h2', id: 'direitos', text: 'Direitos assegurados' },
      { type: 'ul', items: [
        '**Férias anuais remuneradas**, acrescidas de, pelo menos, um terço do salário normal.',
        '**Décimo terceiro salário**, com base na remuneração integral.',
        '**FGTS**, com depósitos mensais em conta vinculada em nome do trabalhador.',
        '**Aviso prévio** proporcional ao tempo de serviço, nos termos da Lei nº 12.506/2011.',
        '**Repouso semanal remunerado**, preferencialmente aos domingos.',
      ] },
      { type: 'h2', id: 'prazos', text: 'Atenção aos prazos' },
      { type: 'p', text: 'A Constituição Federal fixa prazo de cinco anos para reclamar créditos resultantes das relações de trabalho, até o limite de dois anos após a extinção do contrato. Por isso, é recomendável buscar orientação assim que surgirem dúvidas, preservando contracheques, registros de ponto e demais documentos.' },
      { type: 'callout', text: 'Este conteúdo tem caráter exclusivamente informativo e não substitui a análise individualizada de cada situação por um profissional habilitado.' },
    ],
  },
  {
    slug: 'direitos-do-consumidor-compras-internet',
    title: 'Direitos do consumidor nas compras pela internet',
    excerpt: 'Direito de arrependimento, informações obrigatórias e prazos para reclamar de produtos com vício nas compras on-line.',
    category: 'Consumidor',
    areaSlug: 'direito-do-consumidor',
    image: 'storePayment',
    publishedAt: '2026-10-28',
    readingMinutes: 5,
    draft: true,
    body: [
      { type: 'p', text: 'As compras pela internet estão sujeitas ao Código de Defesa do Consumidor (Lei nº 8.078/1990) e ao Decreto nº 7.962/2013, que regulamenta o comércio eletrônico. Essas normas garantem informação clara, atendimento facilitado e mecanismos de proteção ao consumidor.' },
      { type: 'h2', id: 'arrependimento', text: 'Direito de arrependimento' },
      { type: 'p', text: 'O artigo 49 do CDC permite ao consumidor desistir da compra realizada fora do estabelecimento comercial — como pela internet ou por telefone — no prazo de sete dias, contados da assinatura do contrato ou do recebimento do produto ou serviço. Nesse caso, os valores pagos devem ser devolvidos, monetariamente atualizados.' },
      { type: 'h2', id: 'informacao', text: 'Informações obrigatórias' },
      { type: 'p', text: 'O Decreto nº 7.962/2013 determina que os sites de comércio eletrônico apresentem, em local de destaque e de fácil visualização, informações como:' },
      { type: 'ul', items: [
        'Nome empresarial e número de inscrição no CNPJ ou CPF do fornecedor.',
        'Endereço físico e eletrônico e demais informações para localização e contato.',
        'Características essenciais do produto ou serviço, incluindo riscos à saúde e à segurança.',
        'Preço total, com a discriminação de despesas adicionais, como frete.',
        'Condições integrais da oferta, modalidades de pagamento e prazo de entrega.',
      ] },
      { type: 'h2', id: 'vicios', text: 'Produtos com vício' },
      { type: 'p', text: 'Para vícios aparentes ou de fácil constatação, o CDC prevê prazo de trinta dias para reclamar no caso de produtos e serviços não duráveis e de noventa dias para os duráveis. Se o vício não for sanado no prazo de trinta dias, o consumidor pode optar entre a substituição do produto, a restituição do valor pago ou o abatimento proporcional do preço.' },
      { type: 'h2', id: 'canais', text: 'Canais de atendimento' },
      { type: 'p', text: 'Além do atendimento do próprio fornecedor, o consumidor pode registrar reclamações no Procon de sua cidade e na plataforma pública consumidor.gov.br. Guardar comprovantes, protocolos e capturas de tela é importante para documentar a situação.' },
      { type: 'callout', text: 'Este conteúdo tem caráter exclusivamente informativo e não substitui a análise individualizada de cada situação por um profissional habilitado.' },
    ],
  },
]

export const getArticle = (slug?: string) => ARTICLES.find((a) => a.slug === slug)

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))

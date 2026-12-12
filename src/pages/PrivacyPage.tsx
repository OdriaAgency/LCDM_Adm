import { LegalPage } from '../components/LegalPage'
import { SITE } from '../data/site'

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      description="Como a Faria & Mariotti Advogados trata dados pessoais em seu site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."
      updated="Dezembro de 2026"
      sections={[
        {
          title: 'Apresentação',
          content: (
            <p>
              Esta Política de Privacidade descreve como os dados pessoais eventualmente informados neste site são tratados pela {SITE.name},
              em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD) e com o sigilo profissional inerente à advocacia.
            </p>
          ),
        },
        {
          title: 'Dados coletados',
          content: (
            <>
              <p>Ao utilizar o formulário de contato, o usuário pode informar voluntariamente:</p>
              <ul>
                <li>Nome completo;</li>
                <li>Telefone e endereço de e-mail;</li>
                <li>Área de interesse e mensagem.</li>
              </ul>
              <p>Recomenda-se não incluir na mensagem dados pessoais sensíveis, como informações de saúde, que poderão ser tratadas, se necessário, em canal adequado.</p>
            </>
          ),
        },
        {
          title: 'Finalidade e base legal',
          content: (
            <p>
              Os dados são utilizados exclusivamente para responder à solicitação de contato. O tratamento fundamenta-se no consentimento do titular
              (art. 7º, I, da LGPD) e, quando aplicável, nos procedimentos preliminares relacionados a contrato a pedido do titular (art. 7º, V).
            </p>
          ),
        },
        {
          title: 'Compartilhamento e armazenamento',
          content: (
            <p>
              Os dados não são comercializados nem compartilhados com terceiros para fins de publicidade. Poderão ser armazenados em serviços de
              tecnologia contratados para a operação do site, que atuam como operadores e devem adotar medidas de segurança compatíveis.
              Os dados são mantidos apenas pelo tempo necessário ao atendimento da finalidade ou ao cumprimento de obrigações legais.
            </p>
          ),
        },
        {
          title: 'Direitos do titular',
          content: (
            <>
              <p>Nos termos do art. 18 da LGPD, o titular pode solicitar, a qualquer momento:</p>
              <ul>
                <li>Confirmação da existência de tratamento e acesso aos dados;</li>
                <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
                <li>Anonimização, bloqueio ou eliminação de dados desnecessários;</li>
                <li>Eliminação dos dados tratados com base no consentimento e revogação do consentimento.</li>
              </ul>
              <p>
                As solicitações podem ser encaminhadas pelos canais oficiais do escritório: WhatsApp {SITE.whatsapp.display} ou Instagram {SITE.instagram.handle}.
              </p>
            </>
          ),
        },
        {
          title: 'Cookies',
          content: (
            <p>
              Este site não utiliza cookies de publicidade ou de rastreamento. Caso ferramentas de medição de audiência venham a ser adotadas,
              esta política será atualizada e, quando exigido, será solicitado o consentimento do usuário.
            </p>
          ),
        },
        {
          title: 'Alterações desta política',
          content: <p>Esta política pode ser atualizada periodicamente. Recomenda-se a consulta regular desta página.</p>,
        },
      ]}
    />
  )
}

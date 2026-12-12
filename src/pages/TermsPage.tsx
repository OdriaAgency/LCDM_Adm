import { LegalPage } from '../components/LegalPage'
import { SITE } from '../data/site'

export default function TermsPage() {
  return (
    <LegalPage
      title="Termos de Uso"
      description="Condições de uso do site da Faria & Mariotti Advogados."
      updated="Dezembro de 2026"
      sections={[
        {
          title: 'Aceitação',
          content: <p>Ao acessar este site, o usuário declara estar ciente destes Termos de Uso. Caso não concorde com as condições, recomenda-se não utilizar o site.</p>,
        },
        {
          title: 'Caráter informativo',
          content: (
            <>
              <p>
                O conteúdo deste site tem caráter exclusivamente informativo e institucional, em observância ao Código de Ética e Disciplina da OAB
                e ao Provimento nº 205/2021 do Conselho Federal da OAB.
              </p>
              <p>
                As informações disponibilizadas não constituem consulta jurídica, parecer ou promessa de resultado, e não substituem a análise
                individualizada de cada situação por um profissional habilitado.
              </p>
            </>
          ),
        },
        {
          title: 'Relação profissional',
          content: (
            <p>
              O envio de mensagens pelo site, WhatsApp ou redes sociais não estabelece, por si só, relação de prestação de serviços advocatícios,
              que depende de contratação formal.
            </p>
          ),
        },
        {
          title: 'Propriedade intelectual',
          content: (
            <p>
              Os textos, a identidade visual e os demais elementos deste site são protegidos pela legislação de propriedade intelectual. É vedada a
              reprodução sem autorização prévia, ressalvadas as citações com indicação da fonte.
            </p>
          ),
        },
        {
          title: 'Links externos',
          content: <p>Este site pode conter links para serviços de terceiros, como WhatsApp e Instagram, cujas políticas de privacidade e termos são de responsabilidade dos respectivos provedores.</p>,
        },
        {
          title: 'Contato',
          content: <p>Dúvidas sobre estes Termos podem ser encaminhadas pelo WhatsApp {SITE.whatsapp.display} ou pelo Instagram {SITE.instagram.handle}.</p>,
        },
      ]}
    />
  )
}

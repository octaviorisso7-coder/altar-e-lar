import { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock, MessageCircle, ShieldCheck, Truck, RotateCcw, HelpCircle, Cross } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Fale com a Altar & Lar: dúvidas, sugestões, parcerias ou orações. Estamos aqui para servir você.',
}

const contactInfo = [
  { icon: MessageCircle, title: 'WhatsApp', value: '(11) 99999-9999', desc: 'Seg a Sex, 9h às 18h', href: 'https://wa.me/5511999999999', external: true },
  { icon: Mail, title: 'E-mail', value: 'oi@altarelar.com.br', desc: 'Respondemos em até 24h', href: 'mailto:oi@altarelar.com.br', external: false },
  { icon: MapPin, title: 'Endereço', value: 'São Paulo - SP', desc: 'Escritório e centro de distribuição', href: '#', external: false },
]

const faqs = [
  {
    q: 'Como funciona a compra pelo TikTok Shop?',
    a: 'Ao clicar em "Comprar no TikTok Shop" em qualquer produto, você é redirecionado para a nossa loja oficial dentro do app do TikTok. Lá, o checkout é 100% seguro, gerenciado pelo TikTok, com proteção ao comprador, diversas formas de pagamento (Pix, cartão, boleto) e rastreamento do pedido.',
  },
  {
    q: 'Qual o prazo de entrega?',
    a: 'Pedidos confirmados até 14h em dias úteis são despachados no mesmo dia. O prazo de entrega varia por região: capitais (2-5 dias úteis), interior (3-7 dias úteis), Norte/Nordeste (5-10 dias úteis). Frete grátis acima de R$ 299. Você recebe código de rastreio por e-mail e WhatsApp.',
  },
  {
    q: 'Posso trocar ou devolver um produto?',
    a: 'Sim! Você tem até 7 dias corridos após o recebimento para solicitar troca ou devolução, sem precisar justificar. O produto deve estar na embalagem original, sem sinais de uso. O frete de retorno é por nossa conta na primeira troca. Basta nos chamar no WhatsApp ou e-mail.',
  },
  {
    q: 'Os produtos vêm abençoados?',
    a: 'Sim! Cada pedido sai do nosso centro de distribuição após uma breve oração de envio. Itens como terços, imagens e velas recebem uma bênção especial. Acreditamos que isso faz diferença — não é marketing, é fé.',
  },
  {
    q: 'Vocês fazem personalização?',
    a: 'Atualmente oferecemos personalização no Kit Oração em Família (cartão com dedicatória). Para pedidos corporativos, eventos paroquiais ou quantidades maiores (acima de 20 unidades), entre em contato pelo e-mail parcerias@altarelar.com.br — adoramos servir comunidades!',
  },
  {
    q: 'Como sei se o produto é de qualidade?',
    a: 'Testamos tudo antes de colocar à venda. Trabalhamos com fornecedores auditados (artesãos brasileiros, editoras católicas reconhecidas, fábricas certificadas). Materiais são nobres: prata 925, madeira nobre, cera de soja, algodão orgânico. Se não comprariamos para nossa casa, não vendemos para a sua.',
  },
]

export default function ContatoPage() {
  return (
    <>
      <section className="pt-28 pb-16 bg-gradient-to-br from-altar-navy via-altar-navy/90 to-altar-navy-dark">
        <div className="container-altar">
          <div className="max-w-3xl mx-auto text-center">
            <Cross className="w-16 h-16 text-altar-gold mx-auto mb-6" aria-hidden="true" />
            <h1 className="font-display text-display-xl sm:text-5xl text-white mb-6">
              Fale Conosco
            </h1>
            <p className="text-altar-warm/80 text-body-lg leading-relaxed">
              Dúvidas, sugestões, pedidos de oração ou apenas quer nos contar como um produto abençoou sua casa?
              Estamos aqui para ouvir.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="canais-title">
        <div className="container-altar">
          <header className="text-center max-w-2xl mx-auto mb-12">
            <h2 id="canais-title" className="font-display text-display-md text-altar-navy mb-4">
              Canais de Atendimento
            </h2>
            <p className="text-altar-text-muted text-body-lg">Escolha o que for mais confortável para você.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {contactInfo.map((contact) => (
              <article key={contact.title} className="card-altar p-6 text-center hover:shadow-gold transition-shadow duration-300">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-altar-gold/10 flex items-center justify-center text-altar-gold">
                  <contact.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg text-altar-navy mb-1">{contact.title}</h3>
                <p className="font-medium text-altar-text mb-1">{contact.value}</p>
                <p className="text-altar-text-muted text-sm mb-4">{contact.desc}</p>
                {contact.href !== '#' && (
                  <a
                    href={contact.href}
                    target={contact.external ? '_blank' : undefined}
                    rel={contact.external ? 'noopener noreferrer' : undefined}
                    className="link-altar text-sm font-medium"
                  >
                    {contact.external ? 'Abrir no WhatsApp →' : 'Enviar e-mail →'}
                  </a>
                )}
              </article>
            ))}
          </div>

          <div className="max-w-xl mx-auto">
            <h3 className="font-display text-xl text-altar-navy text-center mb-6">Ou envie uma mensagem direta</h3>
            <form className="card-altar p-6 space-y-5" action="/api/contact" method="POST">
              <div>
                <label htmlFor="name" className="label-altar">Nome completo</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="input-altar"
                  required
                  autoComplete="name"
                />
              </div>
              <div>
                <label htmlFor="email" className="label-altar">E-mail</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="input-altar"
                  required
                  autoComplete="email"
                />
              </div>
              <div>
                <label htmlFor="subject" className="label-altar">Assunto</label>
                <select id="subject" name="subject" className="input-altar" required>
                  <option value="">Selecione...</option>
                  <option value="duvida">Dúvida sobre produto</option>
                  <option value="pedido">Meu pedido</option>
                  <option value="troca">Troca ou devolução</option>
                  <option value="parceria">Parceria / Igreja / Evento</option>
                  <option value="oracao">Pedido de oração</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="label-altar">Mensagem</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="input-altar resize-y min-h-[120px]"
                  required
                  placeholder="Conte como podemos ajudar..."
                />
              </div>
              <Button type="submit" className="w-full gap-2">
                Enviar mensagem
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <p className="text-center text-altar-text-muted text-xs">
                Ao enviar, você concorda com nossa <a href="#privacidade" className="underline hover:text-altar-gold">Política de Privacidade</a>.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="section-padding bg-altar-warm" aria-labelledby="faq-title">
        <div className="container-altar">
          <header className="text-center max-w-2xl mx-auto mb-12">
            <h2 id="faq-title" className="font-display text-display-md text-altar-navy mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-altar-text-muted text-body-lg">Respostas rápidas para as dúvidas mais comuns.</p>
          </header>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="card-altar group">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none group-hover:bg-altar-warm/50 transition-colors">
                  <span className="font-medium text-altar-navy pr-10">{faq.q}</span>
                  <HelpCircle className="w-5 h-5 text-altar-gold flex-shrink-0 group-hover:rotate-180 transition-transform duration-300" aria-hidden="true" />
                </summary>
                <div className="px-5 pb-5 text-altar-text leading-relaxed border-t border-altar-border">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="politicas-title">
        <div className="container-altar">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { id: 'entrega', icon: Truck, title: 'Política de Entrega', desc: 'Prazos, frete grátis, rastreio, áreas de cobertura e problemas na entrega.' },
              { id: 'trocas', icon: RotateCcw, title: 'Trocas e Devoluções', desc: 'Direito de arrependimento, defeitos, passo a passo para solicitar e reembolso.' },
              { id: 'privacidade', icon: ShieldCheck, title: 'Política de Privacidade', desc: 'Dados coletados, cookies, LGPD, seus direitos e como exercê-los.' },
            ].map((policy) => (
              <article key={policy.id} className="card-altar p-6 text-center hover:shadow-gold transition-shadow duration-300">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-altar-gold/10 flex items-center justify-center text-altar-gold">
                  <policy.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg text-altar-navy mb-2">{policy.title}</h3>
                <p className="text-altar-text-muted text-sm mb-4">{policy.desc}</p>
                <a href={`/contato#${policy.id}`} className="link-altar text-sm font-medium">
                  Ler política completa →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-altar-navy" aria-labelledby="redes-title">
        <div className="container-altar">
          <div className="max-w-xl mx-auto text-center">
            <h2 id="redes-title" className="font-display text-display-md text-white mb-4">
              Acompanhe nossa jornada
            </h2>
            <p className="text-altar-warm/70 text-body-lg mb-8">
              Versículo do dia, bastidores, lançamentos em primeira mão e comunidade de fé.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://www.tiktok.com/@altarelar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.545,2.405c-3.219,0-5.83,2.061-6.623,4.877c0.697,0.078,1.397,0.146,2.099,0.204
                    c0.615,0.051,1.223,0.176,1.625,0.376c0.404,0.201,1.515,0.261,1.984,0.261c1.595,0,3.118-0.597,4.252-1.761
                    c1.134-1.165,1.769-2.687,1.769-4.392C16.994,4.465,14.688,2.405,12.545,2.405z M10.199,14.146
                    c-0.146,1.472-1.397,3.077-3.241,3.223c0.583-0.082,1.145-0.27,1.632-0.578c0.488-0.31,0.887-0.756,1.188-1.323
                    c0.304-0.573,0.436-1.219,0.421-1.323c-0.714,0.044-1.351,0.251-1.958,0.638c-0.609,0.387-1.071,0.917-1.353,1.566
                    c-0.283,0.649-0.317,1.298-0.317,1.947c0,1.826,1.425,3.25,3.189,3.25c1.074,0,2.087-0.352,2.93-1.031
                    c-0.521-1.691-2.167-3.143-3.969-3.204c-0.044-1.758,1.595-3.077,3.506-2.956
                    c1.912,0.122,3.42,1.686,3.569,3.573c0.162,2.099-1.826,3.552-3.942,3.456c-0.03,0-0.059,0-0.088,0
                    c-1.927-0.108-3.506-1.758-3.552-3.665c-0.045-1.942,1.55-3.451,3.461-3.569
                    c0.323-0.019,0.638-0.044,0.946-0.073c0.015,0.015,0.022,0.03,0.037,0.044
                    C13.681,11.005,12.545,12.545,12.545,14.52c0,0.776-0.236,1.521-0.708,2.131
                    C11.083,15.77,10.344,14.855,10.199,14.146z"/>
                </svg>
                TikTok @altarelar
              </a>
              <a
                href="https://www.instagram.com/altarelar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Instagram @altarelar
              </a>
              <a
                href="https://www.youtube.com/@altarelar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YouTube @altarelar
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
import Link from 'next/link'
import { Cross, Instagram, Youtube, Mail, Truck, ShieldCheck, RotateCcw, MessageCircle } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    navegação: [
      { label: 'Início', href: '/' },
      { label: 'Categorias', href: '/#categorias' },
      { label: 'Nossa História', href: '/sobre' },
      { label: 'Contato', href: '/contato' },
    ],
    ajuda: [
      { label: 'Perguntas Frequentes', href: '/contato#faq' },
      { label: 'Política de Entrega', href: '/contato#entrega' },
      { label: 'Trocas e Devoluções', href: '/contato#trocas' },
      { label: 'Privacidade', href: '/contato#privacidade' },
    ],
    contato: [
      { label: 'WhatsApp', href: 'https://wa.me/5511999999999', external: true },
      { label: 'E-mail', href: 'mailto:oi@altarelar.com.br', external: true },
      { label: 'TikTok', href: 'https://www.tiktok.com/@altarelar', external: true },
      { label: 'Instagram', href: 'https://www.instagram.com/altarelar', external: true },
    ],
  }

  const benefits = [
    { icon: Truck, label: 'Frete Grátis', desc: 'Acima de R$ 299' },
    { icon: ShieldCheck, label: 'Compra Segura', desc: 'Checkout TikTok Shop' },
    { icon: RotateCcw, label: 'Troca Fácil', desc: 'Até 7 dias' },
    { icon: MessageCircle, label: 'Suporte', desc: 'Seg a Sex, 9h-18h' },
  ]

  return (
    <footer className="bg-altar-navy text-altar-warm" role="contentinfo">
      <div className="container-altar section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="Altar & Lar - Início">
              <Cross className="w-8 h-8 text-altar-gold" aria-hidden="true" />
              <span className="font-display font-bold text-2xl text-white">Altar & Lar</span>
            </Link>
            <p className="text-altar-warm/70 text-body-base max-w-xs mb-6 leading-relaxed">
              Produtos religiosos selecionados com carinho para transformar sua casa em um altar vivo.
              Fé, beleza e propósito em cada detalhe.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.tiktok.com/@altarelar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-altar-gold hover:bg-altar-gold/20 transition-all duration-300"
                aria-label="TikTok"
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
              </a>
              <a
                href="https://www.instagram.com/altarelar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-altar-gold hover:bg-altar-gold/20 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://www.youtube.com/@altarelar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-altar-gold hover:bg-altar-gold/20 transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="mailto:oi@altarelar.com.br"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-altar-gold hover:bg-altar-gold/20 transition-all duration-300"
                aria-label="E-mail"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-medium text-lg text-white mb-4">Navegação</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.navegação.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-altar-warm/70 hover:text-altar-gold transition-colors text-body-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-medium text-lg text-white mb-4">Ajuda</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.ajuda.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-altar-warm/70 hover:text-altar-gold transition-colors text-body-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-medium text-lg text-white mb-4">Contato</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.contato.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-altar-warm/70 hover:text-altar-gold transition-colors text-body-base"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit) => (
              <div key={benefit.label} className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-altar-gold flex-shrink-0" aria-hidden="true">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium text-white">{benefit.label}</h4>
                  <p className="text-altar-warm/60 text-sm">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-altar-warm/50 text-sm">
            <p>© {currentYear} Altar & Lar. Todos os direitos reservados.</p>
            <p className="text-center sm:text-right">
              Feito com fé para abençoar lares brasileiros.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
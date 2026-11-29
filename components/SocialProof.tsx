'use client'

import { Star, Quote, Heart, ShieldCheck, Truck } from 'lucide-react'

// TikTok icon (não existe no lucide-react)
function TikTokIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
      aria-hidden="true"
    >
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
  )
}

const testimonials = [
  {
    id: 1,
    name: 'Maria S.',
    location: 'São Paulo - SP',
    avatar: '/images/avatar-maria.jpg',
    rating: 5,
    text: 'O terço de cristal é lindo, muito bem feito. Chegou rápido e bem embalado. Uso todos os dias na oração do rosário. Recomendo de olhos fechados!',
    product: 'Terço Nossa Senhora Aparecida',
    verified: true,
  },
  {
    id: 2,
    name: 'João P.',
    location: 'Belo Horizonte - MG',
    avatar: '/images/avatar-joao.jpg',
    rating: 5,
    text: 'Comprei o planner devocional 2025 para minha esposa e ela amou. A qualidade do papel, a capa, os estudos mensais... tudo impecável. Já vou comprar o de 2026!',
    product: 'Planner Devocional 2025',
    verified: true,
  },
  {
    id: 3,
    name: 'Ana L.',
    location: 'Curitiba - PR',
    avatar: '/images/avatar-ana.jpg',
    rating: 5,
    text: 'A vela "Paz do Senhor" tem um cheiro incrível, realmente acalma na hora da oração. O quadro da Sagrada Família então... ficou perfeito no nosso oratório. Voltarei a comprar.',
    product: 'Vela Aromática + Quadro Sagrada Família',
    verified: true,
  },
]

const stats = [
  { icon: Heart, value: '2.800+', label: 'Clientes felizes' },
  { icon: Star, value: '4.9/5', label: 'Avaliação média' },
  { icon: Truck, value: 'Todo BR', label: 'Entrega nacional' },
  { icon: ShieldCheck, value: '100%', label: 'Checkout seguro' },
]

export function SocialProof() {
  return (
    <section className="section-padding bg-altar-warm" aria-labelledby="social-proof-title">
      <div className="container-altar">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-4">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white flex items-center justify-center shadow-card border border-altar-border">
                <stat.icon className="w-7 h-7 text-altar-gold" aria-hidden="true" />
              </div>
              <div className="font-display text-3xl sm:text-4xl text-altar-navy font-bold">{stat.value}</div>
              <div className="text-altar-text-muted text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <h2 id="social-proof-title" className="sr-only">Depoimentos de clientes</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="card-altar p-6 flex flex-col">
              <div className="flex items-center gap-1 mb-4" aria-label={`${testimonial.rating} de 5 estrelas`}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonial.rating ? 'fill-current text-altar-gold' : 'text-altar-border'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="flex-1">
                <Quote className="w-8 h-8 text-altar-gold/30 mb-3" aria-hidden="true" />
                <p className="text-altar-text text-body-base leading-relaxed mb-4">"{testimonial.text}"</p>
              </blockquote>
              <footer className="flex items-center gap-3 pt-4 border-t border-altar-border">
                <div className="w-10 h-10 rounded-full bg-altar-border flex items-center justify-center text-altar-text-muted font-medium">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-altar-navy text-sm">{testimonial.name}</div>
                  <div className="text-altar-text-muted text-xs">{testimonial.location}</div>
                </div>
              </footer>
              <div className="mt-4 flex items-center gap-2 text-altar-gold text-xs">
                <TikTokIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>@altarelar no TikTok</span>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.tiktok.com/@altarelar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <TikTokIcon className="w-5 h-5" aria-hidden="true" />
            Ver mais no nosso TikTok
          </a>
        </div>
      </div>
    </section>
  )
}
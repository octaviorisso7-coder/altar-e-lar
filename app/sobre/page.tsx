import { Metadata } from 'next'
import { Cross, Heart, Sparkles, Truck, ShieldCheck, Users, BookOpen, Flame, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Nossa História',
  description: 'Conheça a história da Altar & Lar: uma marca nascida da fé para abençoar lares brasileiros com produtos religiosos de qualidade.',
}

const values = [
  { icon: Cross, title: 'Fé no Centro', desc: 'Cada produto é escolhido e criado para aproximar você de Deus no dia a dia.' },
  { icon: Heart, title: 'Amor nos Detalhes', desc: 'Da matéria-prima à embalagem, tudo é feito com carinho e excelência.' },
  { icon: Sparkles, title: 'Beleza que Eleva', desc: 'A estética sagrada não é supérflua — ela prepara o coração para a oração.' },
  { icon: Users, title: 'Comunidade Real', desc: 'Não vendemos só produtos; construímos uma família de fé no Brasil inteiro.' },
]

const milestones = [
  { year: '2023', title: 'O Chamado', desc: 'Nasce o desejo de levar beleza sacra para lares brasileiros através do TikTok.' },
  { year: '2024', title: 'Primeiros Passos', desc: 'Lançamento da página @altarelar e primeiros 10k seguidores. Validação do nicho.' },
  { year: '2024', title: 'TikTok Shop', desc: 'Aprovação no TikTok Shop Brasil. Início das vendas diretas pelo app.' },
  { year: '2025', title: 'Altar & Lar', desc: 'Lançamento do site próprio, expansão do catálogo e consolidação da marca.' },
]

const team = [
  { name: 'Fundadora', role: 'Idealizadora & Curadora', bio: 'Arquiteta de formação, converteu a paixão por espaços sagrados em missão de vida.' },
  { name: 'Equipe', role: 'Curadoria & Atendimento', bio: 'Selecionamos cada produto testando qualidade, procedência e beleza espiritual.' },
]

export default function SobrePage() {
  return (
    <>
      <section className="pt-28 pb-16 bg-gradient-to-br from-altar-navy via-altar-navy/90 to-altar-navy-dark">
        <div className="container-altar">
          <div className="max-w-3xl mx-auto text-center">
            <Cross className="w-16 h-16 text-altar-gold mx-auto mb-6" aria-hidden="true" />
            <h1 className="font-display text-display-xl sm:text-5xl text-white mb-6">
              Nossa História
            </h1>
            <p className="text-altar-warm/80 text-body-lg leading-relaxed">
              A Altar & Lar nasceu de um desejo simples: ajudar famílias brasileiras a transformarem suas casas
              em verdadeiros altares vivos, onde a fé se faz presente em cada detalhe.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="missao-title">
        <div className="container-altar">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 id="missao-title" className="font-display text-display-md text-altar-navy mb-6">
                Nossa Missão
              </h2>
              <div className="space-y-4 text-altar-text text-body-lg leading-relaxed">
                <p>
                  Acreditamos que o lar é a primeira igreja doméstica. É onde rezamos juntos, onde os filhos aprendem
                  a fazer o sinal da cruz, onde o terço descansa na cabeceira, onde a vela acesa marca o tempo da oração.
                </p>
                <p>
                  Por isso, cada produto da Altar & Lar é escolhido com três critérios inegociáveis:
                </p>
                <ul className="space-y-3 list-none">
                  {[
                    'Qualidade real — materiais nobres, acabamento artesanal, durabilidade.',
                    'Beleza sacra — estética que eleva o espírito, não apenas decora.',
                    'Propósito claro — cada item tem uma razão espiritual, um versículo, uma intenção.',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-altar-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-altar-gold" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-altar-warm">
              <div className="absolute inset-0 flex items-center justify-center">
                <Cross className="w-24 h-24 text-altar-gold/20" aria-hidden="true" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-altar-navy/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-altar-gold text-sm font-medium uppercase tracking-widest mb-1">Missão</p>
                <p className="font-display text-xl sm:text-2xl font-medium">Levar o Céu para dentro de casa</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-altar-warm" aria-labelledby="valores-title">
        <div className="container-altar">
          <header className="text-center max-w-2xl mx-auto mb-12">
            <h2 id="valores-title" className="font-display text-display-md text-altar-navy mb-4">
              O que nos move
            </h2>
            <p className="text-altar-text-muted text-body-lg">Nossos valores não são slogans — são bússolas para cada decisão.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {values.map((value) => (
              <article key={value.title} className="card-altar p-6 text-center hover:shadow-gold transition-shadow duration-300">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-altar-gold/10 flex items-center justify-center text-altar-gold">
                  <value.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl text-altar-navy mb-2">{value.title}</h3>
                <p className="text-altar-text-muted">{value.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="historia-title">
        <div className="container-altar">
          <header className="text-center max-w-2xl mx-auto mb-12">
            <h2 id="historia-title" className="font-display text-display-md text-altar-navy mb-4">
              Nossa Jornada
            </h2>
            <p className="text-altar-text-muted text-body-lg">De um sonho no coração a milhares de lares abençoados.</p>
          </header>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-altar-border -translate-x-1/2" aria-hidden="true" />
            <div className="space-y-10 relative">
              {milestones.map((milestone, index) => (
                <article key={milestone.year} className="relative flex gap-6">
                  <div className="relative flex-shrink-0 w-12 h-12 rounded-full bg-altar-gold flex items-center justify-center text-altar-navy font-bold text-lg z-10 border-4 border-white shadow-card">
                    {milestone.year.slice(-2)}
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="card-altar p-5">
                      <h3 className="font-display text-lg text-altar-navy mb-1">{milestone.title}</h3>
                      <p className="text-altar-text-muted text-sm">{milestone.desc}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-altar-navy" aria-labelledby="equipe-title">
        <div className="container-altar">
          <header className="text-center max-w-2xl mx-auto mb-12">
            <h2 id="equipe-title" className="font-display text-display-md text-white mb-4">
              Por trás da Altar & Lar
            </h2>
            <p className="text-altar-warm/70 text-body-lg">Pessoas reais, fé real, cuidado real.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {team.map((member) => (
              <article key={member.name} className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-altar-gold/20 flex items-center justify-center text-altar-gold">
                  <Cross className="w-10 h-10" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl text-white mb-1">{member.name}</h3>
                <p className="text-altar-gold text-sm font-medium mb-3">{member.role}</p>
                <p className="text-altar-warm/70">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="compromisso-title">
        <div className="container-altar">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="compromisso-title" className="font-display text-display-md text-altar-navy mb-6">
              Nosso Compromisso com Você
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-center justify-center gap-3 p-4 bg-white rounded-xl border border-altar-border">
                <Truck className="w-6 h-6 text-altar-gold" aria-hidden="true" />
                <span className="font-medium text-altar-navy">Entrega cuidadosa para todo Brasil</span>
              </div>
              <div className="flex items-center justify-center gap-3 p-4 bg-white rounded-xl border border-altar-border">
                <ShieldCheck className="w-6 h-6 text-altar-gold" aria-hidden="true" />
                <span className="font-medium text-altar-navy">Checkout 100% seguro no TikTok Shop</span>
              </div>
              <div className="flex items-center justify-center gap-3 p-4 bg-white rounded-xl border border-altar-border">
                <RotateCcw className="w-6 h-6 text-altar-gold" aria-hidden="true" />
                <span className="font-medium text-altar-navy">Troca fácil em até 7 dias</span>
              </div>
              <div className="flex items-center justify-center gap-3 p-4 bg-white rounded-xl border border-altar-border">
                <Flame className="w-6 h-6 text-altar-gold" aria-hidden="true" />
                <span className="font-medium text-altar-navy">Cada pedido vai com oração</span>
              </div>
            </div>

            <Link href="https://www.tiktok.com/shop/altarelar" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gap-3 px-8 py-4 text-lg">
                Conhecer nossos produtos
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
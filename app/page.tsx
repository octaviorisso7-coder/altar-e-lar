import { Hero } from '@/components/Hero'
import { CategoryGrid } from '@/components/CategoryGrid'
import { SocialProof } from '@/components/SocialProof'
import { products } from '@/lib/products'
import { categories } from '@/lib/categories'
import { ProductCard } from '@/components/ProductCard'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Cross } from 'lucide-react'

const featuredProducts = products.filter(p => p.featured && p.inStock).slice(0, 4)

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section-padding" aria-labelledby="destaques-title">
        <div className="container-altar">
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 id="destaques-title" className="font-display text-display-md sm:text-display-lg text-altar-navy">
                Destaques da Semana
              </h2>
              <p className="text-altar-text-muted mt-1">Nossos mais vendidos e novidades</p>
            </div>
            <Link href="https://www.tiktok.com/shop/altarelar" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" className="gap-2">
                Ver todos no TikTok Shop
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      <CategoryGrid categories={categories} />

      <SocialProof />

      <section className="section-padding bg-altar-navy" aria-labelledby="newsletter-title">
        <div className="container-altar">
          <div className="max-w-2xl mx-auto text-center">
            <Cross className="w-10 h-10 text-altar-gold mx-auto mb-4" aria-hidden="true" />
            <h2 id="newsletter-title" className="font-display text-display-md text-white mb-4">
              Receba bênçãos no seu e-mail
            </h2>
            <p className="text-altar-warm/70 text-body-lg mb-8">
              Versículo do dia, dicas de oração, lançamentos e ofertas exclusivas. Sem spam, só graça.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="/api/newsletter" method="POST">
              <input
                type="email"
                name="email"
                placeholder="seu@email.com"
                className="input-altar flex-1"
                required
                aria-label="Seu e-mail"
              />
              <Button type="submit" className="whitespace-nowrap">
                Inscrever-se
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </form>
            <p className="text-altar-warm/50 text-xs mt-4">Ao se inscrever, você concorda com nossa <a href="/contato#privacidade" className="underline hover:text-altar-gold">Política de Privacidade</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
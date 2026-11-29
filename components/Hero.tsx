'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Cross, Sparkles, ArrowRight, ShoppingBag } from 'lucide-react'
import { Button } from './ui/Button'

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-altar-navy/90 via-altar-navy/70 to-altar-navy/90" />
      </div>

      <div className="relative z-10 container-altar px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-6 sm:mb-8 border border-white/20">
            <Cross className="w-5 h-5 text-altar-gold" aria-hidden="true" />
            <span className="text-altar-gold text-sm font-medium">Altar & Lar — Fé que decora, amor que transforma</span>
          </div>

          <h1 className="font-display text-display-xl sm:text-5xl lg:text-6xl text-white mb-6 sm:mb-8 leading-tight tracking-tight">
            Transforme seu lar em
            <br />
            <span className="text-altar-gold">um altar vivo</span>
          </h1>

          <p className="text-altar-warm/90 text-body-lg sm:text-xl max-w-2xl mx-auto mb-10 sm:mb-12 leading-relaxed">
            Produtos religiosos selecionados com carinho para sua casa: terços artesanais, imagens, velas aromáticas,
            livros devocionais e roupas com versículos. Cada peça carrega propósito e beleza.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="https://www.tiktok.com/shop/altarelar"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="gap-3 px-8 py-4 text-lg">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                Comprar no TikTok Shop
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/#categorias">
              <Button size="lg" variant="secondary" className="gap-3 px-8 py-4 text-lg border-white text-white hover:bg-white hover:text-altar-navy">
                Conhecer Categorias
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-altar-warm/70 text-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-altar-gold" aria-hidden="true" />
              <span>Entrega para todo Brasil</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-altar-gold" aria-hidden="true" />
              <span>Checkout seguro TikTok Shop</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-altar-gold" aria-hidden="true" />
              <span>Produtos abençoados</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <ArrowRight className="w-6 h-6 text-altar-warm/50 rotate-90" />
      </div>
    </section>
  )
}
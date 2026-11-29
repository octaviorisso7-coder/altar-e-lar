'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingBag, Menu, X, Cross, Home } from 'lucide-react'
import { categories } from '@/lib/categories'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-card border-b border-altar-border'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-altar" aria-label="Navegação principal">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link
            href="/"
            className="flex items-center gap-2 text-altar-navy hover:opacity-80 transition-opacity"
            aria-label="Altar & Lar - Início"
          >
            <Cross className="w-7 h-7 text-altar-gold" aria-hidden="true" />
            <span className="font-display font-semibold text-xl sm:text-2xl tracking-tight">
              Altar & Lar
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/#categorias"
              className="text-altar-text font-medium hover:text-altar-gold transition-colors"
            >
              Categorias
            </Link>
            <Link
              href="/sobre"
              className="text-altar-text font-medium hover:text-altar-gold transition-colors"
            >
              Nossa História
            </Link>
            <Link
              href="/contato"
              className="text-altar-text font-medium hover:text-altar-gold transition-colors"
            >
              Contato
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://www.tiktok.com/@altarelar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-sm"
              aria-label="Nosso TikTok"
            >
              TikTok
            </a>
            <Link
              href="https://www.tiktok.com/shop/altarelar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm"
              aria-label="Comprar no TikTok Shop"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              Loja
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-altar-text hover:text-altar-gold transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-4 pt-4 border-t border-altar-border">
            <Link
              href="/#categorias"
              className="px-2 py-2 text-altar-text font-medium hover:text-altar-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Categorias
            </Link>
            <Link
              href="/sobre"
              className="px-2 py-2 text-altar-text font-medium hover:text-altar-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Nossa História
            </Link>
            <Link
              href="/contato"
              className="px-2 py-2 text-altar-text font-medium hover:text-altar-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contato
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <a
                href="https://www.tiktok.com/@altarelar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-center"
              >
                TikTok
              </a>
              <Link
                href="https://www.tiktok.com/shop/altarelar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                Loja TikTok Shop
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Category } from '@/lib/categories'

interface CategoryGridProps {
  categories: Category[]
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section id="categorias" aria-labelledby="categorias-title" className="section-padding">
      <div className="container-altar">
        <header className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 id="categorias-title" className="font-display text-display-md sm:text-display-lg text-altar-navy mb-4">
            Nossas Categorias
          </h2>
          <p className="text-altar-text-muted text-body-lg">
            Encontre tudo para seu altar doméstico e vida de oração
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category) => (
            <article key={category.slug} className="group">
              <Link
                href={`/categoria/${category.slug}`}
                className="block card-altar overflow-hidden h-full flex flex-col"
                aria-label={`Ver produtos: ${category.name} (${category.productCount} itens)`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-altar-warm">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-altar-navy/80 via-altar-navy/20 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                    <span className="text-altar-gold text-xs font-medium uppercase tracking-widest mb-2">
                      {category.productCount} produtos
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-medium mb-1">
                      {category.name}
                    </h3>
                    <p className="text-altar-warm/80 text-sm sm:text-base max-w-xs line-clamp-2">
                      {category.description}
                    </p>
                  </div>
                </div>
                <div className="p-4 sm:p-5 bg-white flex-1 flex flex-col">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-altar-navy">Ver coleção</span>
                    <svg
                      className="w-5 h-5 text-altar-gold group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="text-center mt-10 sm:mt-12">
          <Link
            href="https://www.tiktok.com/shop/altarelar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            Ver todos os produtos no TikTok Shop
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
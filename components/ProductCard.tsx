'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Tag } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Product } from '@/lib/products'
import { formatPrice, calculateDiscount } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'featured' | 'compact'
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const discount = product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0
  const isFeatured = variant === 'featured'

  return (
    <article className="group">
      <Link
        href={`/produto/${product.slug}`}
        className="block card-altar h-full flex flex-col"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <div className="relative aspect-square overflow-hidden bg-altar-warm">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-altar-gold-vibrant text-altar-navy text-xs font-bold px-2 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-altar-navy/70 flex items-center justify-center">
              <span className="text-white font-medium px-4 py-2 bg-altar-gold-vibrant rounded-lg">
                Esgotado
              </span>
            </div>
          )}
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-altar-text-muted hover:text-altar-gold hover:bg-white transition-all duration-300 shadow-soft"
              aria-label="Adicionar aos favoritos"
            >
              <Heart className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-altar-gold text-xs font-medium uppercase tracking-wide">
              {product.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </span>
            {product.featured && (
              <Tag className="w-4 h-4 text-altar-gold flex-shrink-0" aria-hidden="true" />
            )}
          </div>

          <h3 className="font-display font-semibold text-altar-navy text-lg sm:text-xl mb-2 line-clamp-2 group-hover:text-altar-gold transition-colors">
            {product.name}
          </h3>

          {product.verse && (
            <p className="verse-text text-altar-text-muted text-sm mb-3 line-clamp-2 italic leading-relaxed">
              "{product.verse}"
              {product.verseRef && <span className="not-italic font-medium text-altar-gold"> — {product.verseRef}</span>}
            </p>
          )}

          <p className="text-altar-text-muted text-body-sm mb-4 flex-1 line-clamp-2">
            {product.shortDescription}
          </p>

          <div className="flex items-baseline gap-3 mb-4">
            <span className="font-display font-bold text-xl text-altar-navy">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-altar-text-muted line-through text-sm">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <Button
            className="w-full"
            variant="primary"
            disabled={!product.inStock}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            {product.inStock ? 'Ver no TikTok Shop' : 'Esgotado'}
          </Button>
        </div>
      </Link>
    </article>
  )
}
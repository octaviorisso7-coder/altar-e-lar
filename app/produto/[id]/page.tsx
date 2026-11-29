import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getProductBySlug, getAllProductSlugs, getRelatedProducts } from '@/lib/products'
import { formatPrice, calculateDiscount, generateWhatsAppMessage } from '@/lib/utils'
import { TikTokShopButton } from '@/components/TikTokShopButton'
import { ProductCard } from '@/components/ProductCard'
import { Button } from '@/components/ui/Button'
import { ArrowLeft, Heart, Share2, Truck, ShieldCheck, RotateCcw, Star, ChevronDown, ChevronUp, Cross } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const slugs = getAllProductSlugs()
  return slugs.map((slug) => ({ id: slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params
  const product = getProductBySlug(id)

  if (!product) {
    return { title: 'Produto não encontrado' }
  }

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Altar & Lar`,
      description: product.shortDescription,
      images: product.images,
      type: 'website',
    },
    other: {
      'product:price:amount': product.price.toString(),
      'product:price:currency': 'BRL',
      'product:availability': product.inStock ? 'in stock' : 'out of stock',
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = getProductBySlug(id)

  if (!product) {
    notFound()
  }

  const discount = product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0
  const relatedProducts = getRelatedProducts(product.id, product.category)
  const whatsappUrl = generateWhatsAppMessage(product.name, product.tiktokShopUrl)

  return (
    <>
      <section className="pt-28 pb-8">
        <div className="container-altar">
          <Link href={`/categoria/${product.category}`} className="inline-flex items-center gap-2 text-altar-text-muted hover:text-altar-gold transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Voltar
          </Link>

          <nav className="flex items-center gap-2 text-sm text-altar-text-muted mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-altar-gold transition-colors">Início</Link>
            <span>/</span>
            <Link href={`/categoria/${product.category}`} className="hover:text-altar-gold transition-colors">
              {product.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Link>
            <span>/</span>
            <span className="text-altar-navy font-medium truncate max-w-[200px]">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="sticky top-24 lg:top-28">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-altar-warm mb-4">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {discount > 0 && (
                  <span className="absolute top-4 left-4 bg-altar-gold-vibrant text-altar-navy text-sm font-bold px-3 py-1 rounded-full">
                    -{discount}%
                  </span>
                )}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-altar-navy/70 flex items-center justify-center">
                    <span className="text-white font-medium px-6 py-3 bg-altar-gold-vibrant rounded-lg text-lg">
                      Esgotado
                    </span>
                  </div>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-3" role="group" aria-label="Imagens do produto">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      className="relative aspect-square rounded-xl overflow-hidden bg-altar-warm border-2 border-transparent hover:border-altar-gold transition-colors"
                      aria-label={`Ver imagem ${index + 1}`}
                      aria-current={index === 0 ? 'true' : 'false'}
                    >
                      <Image
                        src={image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="25vw"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <header>
                <span className="text-altar-gold text-xs font-medium uppercase tracking-wide">
                  {product.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </span>
                <h1 className="font-display text-display-md sm:text-display-lg text-altar-navy mt-2 mb-4">
                  {product.name}
                </h1>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1" aria-label={`${5} de 5 estrelas`}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current text-altar-gold" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-altar-text-muted text-sm">4.9 (127 avaliações)</span>
                </div>

                <div className="flex items-baseline gap-4">
                  <span className="font-display font-bold text-3xl sm:text-4xl text-altar-navy">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-altar-text-muted line-through text-xl">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {product.verse && (
                  <blockquote className="verse-text text-altar-text text-body-lg border-l-4 border-altar-gold pl-4 my-6 italic leading-relaxed">
                    "{product.verse}"
                    {product.verseRef && (
                      <footer className="not-italic text-altar-gold font-medium text-base mt-2 block">
                        — {product.verseRef}
                      </footer>
                    )}
                  </blockquote>
                )}
              </header>

              <div className="prose prose-altar max-w-none text-altar-text text-body-base leading-relaxed">
                <p>{product.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-altar-warm rounded-xl border border-altar-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-altar-gold">
                    <Truck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium text-altar-navy">Entrega para todo Brasil</p>
                    <p className="text-altar-text-muted text-sm">Frete grátis acima de R$ 299</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-altar-gold">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium text-altar-navy">Compra segura</p>
                    <p className="text-altar-text-muted text-sm">Checkout no TikTok Shop</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-altar-gold">
                    <RotateCcw className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium text-altar-navy">Troca fácil</p>
                    <p className="text-altar-text-muted text-sm">Até 7 dias após recebimento</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-altar-gold">
                    <Cross className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium text-altar-navy">Produto abençoado</p>
                    <p className="text-altar-text-muted text-sm">Enviado com oração</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <TikTokShopButton
                  productUrl={product.tiktokShopUrl}
                  productName={product.name}
                  variant="primary"
                  className="flex-1"
                />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="secondary" className="flex-1 gap-2">
                    <Share2 className="w-5 h-5" aria-hidden="true" />
                    Dúvidas no WhatsApp
                  </Button>
                </a>
              </div>

              {product.inStock && (
                <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-100 rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-green-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium text-green-800">Em estoque — Envio imediato</p>
                    <p className="text-green-700 text-sm">Pedidos até 14h saem no mesmo dia útil</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {product.dimensions || product.weight || product.sku ? (
        <section className="py-12 bg-altar-warm border-y border-altar-border" aria-labelledby="detalhes-title">
          <div className="container-altar">
            <h2 id="detalhes-title" className="font-display text-xl text-altar-navy mb-6">Detalhes do Produto</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.sku && (
                <>
                  <dt className="text-altar-text-muted">SKU</dt>
                  <dd className="font-medium text-altar-navy font-mono">{product.sku}</dd>
                </>
              )}
              {product.dimensions && (
                <>
                  <dt className="text-altar-text-muted">Dimensões</dt>
                  <dd className="font-medium text-altar-navy">{product.dimensions}</dd>
                </>
              )}
              {product.weight && (
                <>
                  <dt className="text-altar-text-muted">Peso aproximado</dt>
                  <dd className="font-medium text-altar-navy">{product.weight} kg</dd>
                </>
              )}
              <dt className="text-altar-text-muted">Material</dt>
              <dd className="font-medium text-altar-navy">
                {product.category === 'tercos-acessorios' && 'Prata 925, cristal, madeira de oliveira'}
                {product.category === 'decoracao-altares' && 'Madeira nobre, resina premium, folha de ouro'}
                {product.category === 'velas-incensos' && 'Cera de soja 100% natural, óleos essenciais puros'}
                {product.category === 'livros-devocionais' && 'Papel pólen 90g, capa dura linho, hot-stamping'}
                {product.category === 'roupas-fé' && 'Algodão orgânico certificado GOTS, silk à base d\'água'}
                {product.category === 'presentes-especiais' && 'Caixa kraft premium, tecido linho, itens variados'}
              </dd>
              <dt className="text-altar-text-muted">Cuidados</dt>
              <dd className="font-medium text-altar-navy">
                {product.category === 'velas-incensos' ? 'Mantenha longe de correntes de ar. Apare o pavio a 5mm antes de cada uso.' : ''}
                {product.category === 'tercos-acessorios' ? 'Guarde no saquinho incluso. Evite contato com perfumes e produtos químicos.' : ''}
                {product.category === 'decoracao-altares' ? 'Limpe com pano seco macio. Não use produtos abrasivos.' : ''}
                {product.category === 'livros-devocionais' ? 'Manuseie com mãos limpas. Evite exposição direta ao sol.' : ''}
                {product.category === 'roupas-fé' ? 'Lave do avesso em água fria. Não use alvejante. Seque à sombra.' : ''}
                {product.category === 'presentes-especiais' ? 'Verifique cuidados de cada item individualmente na caixa.' : ''}
              </dd>
            </dl>
          </div>
        </section>
      ) : null}

      {relatedProducts.length > 0 && (
        <section className="section-padding" aria-labelledby="relacionados-title">
          <div className="container-altar">
            <header className="flex items-center justify-between mb-8">
              <h2 id="relacionados-title" className="font-display text-display-md text-altar-navy">
                Você também pode gostar
              </h2>
              <Link href={`/categoria/${product.category}`} className="text-altar-gold hover:underline text-sm font-medium">
                Ver todos da categoria
              </Link>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
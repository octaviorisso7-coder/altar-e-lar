import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { categories, getCategoryBySlug, getAllCategorySlugs } from '@/lib/categories'
import { getProductsByCategory } from '@/lib/products'
import { CategoryGrid } from '@/components/CategoryGrid'
import { ProductCard } from '@/components/ProductCard'
import { Button } from '@/components/ui/Button'
import { ArrowLeft, Filter, ChevronDown } from 'lucide-react'
import Link from 'next/link'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllCategorySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = getCategoryBySlug(slug)

  if (!category) {
    return { title: 'Categoria não encontrada' }
  }

  return {
    title: category.name,
    description: category.description,
    openGraph: {
      title: `${category.name} | Altar & Lar`,
      description: category.description,
      images: [category.image],
    },
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const products = getProductsByCategory(slug)

  return (
    <>
      <section className="pt-28 pb-12 bg-altar-navy">
        <div className="container-altar">
          <Link href="/#categorias" className="inline-flex items-center gap-2 text-altar-warm/80 hover:text-altar-gold transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Voltar às categorias
          </Link>
          <header className="text-center max-w-2xl mx-auto">
            <h1 className="font-display text-display-md sm:text-display-lg text-white mb-4">{category.name}</h1>
            <p className="text-altar-warm/70 text-body-lg">{category.description}</p>
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-altar-gold text-sm">
              {products.length} produto{products.length !== 1 ? 's' : ''} disponível{products.length !== 1 ? 'eis' : ''}
            </div>
          </header>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="produtos-title">
        <div className="container-altar">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h2 id="produtos-title" className="font-display text-display-md text-altar-navy">Produtos</h2>
            <div className="flex items-center gap-3">
              <label htmlFor="sort" className="text-altar-text-muted text-sm">Ordenar por:</label>
              <select id="sort" className="input-altar w-auto py-2 text-sm appearance-none bg-white" aria-label="Ordenar produtos">
                <option value="featured">Destaques</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
                <option value="newest">Mais recentes</option>
              </select>
            </div>
          </div>

          {products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8" role="list">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <div className="text-center mt-12">
                <Link href="https://www.tiktok.com/shop/altarelar" target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" className="gap-2">
                    Ver mais no TikTok Shop
                    <ArrowLeft className="w-4 h-4 rotate-180" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <Filter className="w-16 h-16 text-altar-border mx-auto mb-4" aria-hidden="true" />
              <h3 className="font-display text-xl text-altar-text mb-2">Nenhum produto encontrado</h3>
              <p className="text-altar-text-muted mb-6">Esta categoria está sendo atualizada. Volte em breve!</p>
              <Link href="/#categorias">
                <Button variant="secondary">Ver outras categorias</Button>
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
export interface Category {
  slug: string
  name: string
  description: string
  icon: string
  image: string
  productCount: number
}

export const categories: Category[] = [
  {
    slug: 'decoracao-altares',
    name: 'Decoração & Altares',
    description: 'Imagens, quadros, velas e itens para compor seu espaço sagrado',
    icon: 'Home',
    image: '/images/cat-decoracao.jpg',
    productCount: 12,
  },
  {
    slug: 'tercos-acessorios',
    name: 'Terços & Acessórios',
    description: 'Terços artesanais, colares, pulseiras e anéis de fé',
    icon: 'Gem',
    image: '/images/cat-tercos.jpg',
    productCount: 15,
  },
  {
    slug: 'livros-devocionais',
    name: 'Livros & Devocionais',
    description: 'Bíblias, planners, estudos bíblicos e literatura espiritual',
    icon: 'BookOpen',
    image: '/images/cat-livros.jpg',
    productCount: 8,
  },
  {
    slug: 'roupas-fé',
    name: 'Roupas com Fé',
    description: 'Camisas, moletons e acessórios com versículos e mensagens',
    icon: 'Shirt',
    image: '/images/cat-roupas.jpg',
    productCount: 10,
  },
  {
    slug: 'velas-incensos',
    name: 'Velas & Incensos',
    description: 'Velas aromáticas, incensos e difusores para oração',
    icon: 'Flame',
    image: '/images/cat-velas.jpg',
    productCount: 6,
  },
  {
    slug: 'presentes-especiais',
    name: 'Presentes Especiais',
    description: 'Kits presente, caixas de oração e memórias personalizadas',
    icon: 'Gift',
    image: '/images/cat-presentes.jpg',
    productCount: 5,
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getAllCategorySlugs(): string[] {
  return categories.map((c) => c.slug)
}
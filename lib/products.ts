export interface Product {
  id: string
  slug: string
  name: string
  shortDescription: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  tags: string[]
  verse?: string
  verseRef?: string
  inStock: boolean
  featured: boolean
  tiktokShopUrl: string
  sku: string
  weight?: number
  dimensions?: string
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'terco-nossa-senhora-aparecida',
    name: 'Terço Nossa Senhora Aparecida - Cristal e Prata',
    shortDescription: 'Terço artesanal com contas de cristal facetado e medalha de Nossa Senhora Aparecida em prata 925.',
    description: `Terço artesanal confeccionado com contas de cristal facetado de 8mm que captam e refletem a luz, simbolizando a pureza da fé. A medalha central traz a imagem de Nossa Senhora Aparecida, padroeira do Brasil, em prata 925 com acabamento envelhecido. O crucifixo em prata 925 complementa a peça com elegância e reverência.

Cada terço é montado à mão com fio de nylon resistente e entremeio reforçado, garantindo durabilidade para o uso diário na oração do Rosário. Acompanha saquinho de veludo azul marinho com fecho de cordão dourado, ideal para presente ou guarda pessoal.

Este terço foi pensado para acompanhar seus momentos de intimidade com Deus, seja na oração do terço diário, na novena ou nas horas de maior necessidade. A beleza das contas de cristal ajuda a manter o foco e a devoção durante a oração.`,
    price: 89.90,
    originalPrice: 119.90,
    images: [
      '/images/terco-aparecida-1.jpg',
      '/images/terco-aparecida-2.jpg',
      '/images/terco-aparecida-3.jpg',
    ],
    category: 'tercos-acessorios',
    tags: ['terço', 'nossa senhora aparecida', 'cristal', 'prata 925', 'artesanal', 'presente'],
    verse: 'Eis aqui a serva do Senhor; faça-se em mim segundo a tua palavra.',
    verseRef: 'Lucas 1:38',
    inStock: true,
    featured: true,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/terco-aparecida',
    sku: 'ALT-TRC-001',
    weight: 0.085,
    dimensions: 'Comprimento total: 58cm | Contas: 8mm',
  },
  {
    id: '2',
    slug: 'quadro-sagrada-familia',
    name: 'Quadro Sagrada Família - Madeira Entalhada',
    shortDescription: 'Quadro decorativo em madeira nobre com entalhe da Sagrada Família, acabamento em folha de ouro.',
    description: `Quadro decorativo artesanal em madeira nobre (cedro rosa) com entalhe manual da Sagrada Família — Jesus, Maria e José em momento de ternura familiar. O acabamento em folha de ouro 22k nas auréolas e detalhes confere luminosidade e sacralidade à peça.

O fundo em veludo azul marinho cria contraste elegante, enquanto a moldura em madeira entalhada com motivos marianos (lírios, estrelas, M coroado) emoldura a cena com delicadeza. Vidro anti-reflexo protege a obra.

Dimensões ideais para oratórios, cabeceiras de cama, salas de estar ou capelas domésticas. Acompanha sistema de fixação invisível (dente de serra) e certificado de autenticidade do artesão.

Uma peça que transmite a paz do lar de Nazaré para o seu lar.`,
    price: 247.00,
    originalPrice: 319.00,
    images: [
      '/images/quadro-sagrada-familia-1.jpg',
      '/images/quadro-sagrada-familia-2.jpg',
    ],
    category: 'decoracao-altares',
    tags: ['quadro', 'sagrada família', 'madeira', 'entalhe', 'folha de ouro', 'decoração'],
    verse: 'Jesus crescia em estatura, em sabedoria e em graça diante de Deus e dos homens.',
    verseRef: 'Lucas 2:52',
    inStock: true,
    featured: true,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/quadro-sagrada-familia',
    sku: 'ALT-QDR-001',
    weight: 1.2,
    dimensions: '30x40cm | Profundidade: 3cm',
  },
  {
    id: '3',
    slug: 'vela-aromatica-paz',
    name: 'Vela Aromática "Paz do Senhor" - Lavanda & Sândalo',
    shortDescription: 'Vela artesanal de cera de soja com óleos essenciais de lavanda e sândalo. 40h de queima.',
    description: `Vela artesanal produzida com cera de soja 100% natural, livre de parafina e toxinas. A fragrância "Paz do Senhor" combina óleos essenciais puros de lavanda (calmante, propícia à meditação) e sândalo (grounding, elevação espiritual) — uma sinergia criada para momentos de oração, leitura bíblica ou meditação cristã.

O pavio de algodão orgânico garante queima limpa e uniforme por aproximadamente 40 horas. O frasco de vidro âmbar reutilizável (após limpeza, vira porta-temperos ou vaso) tem tampa de bambu com vedação hermética.

A etiqueta traz o versículo "A paz do Senhor esteja convosco" (Jo 20,19) em tipografia elegante. Cada vela é abençoada antes do envio.

Acenda esta vela ao iniciar seu tempo com Deus e deixe o aroma preparar seu coração para a escuta.`,
    price: 58.00,
    images: [
      '/images/vela-paz-1.jpg',
      '/images/vela-paz-2.jpg',
    ],
    category: 'velas-incensos',
    tags: ['vela', 'aromática', 'lavanda', 'sândalo', 'cera de soja', 'oração'],
    verse: 'A paz deixo a vocês; a minha paz lhes dou. Não a dou como o mundo dá.',
    verseRef: 'João 14:27',
    inStock: true,
    featured: false,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/vela-paz',
    sku: 'ALT-VEL-001',
    weight: 0.38,
    dimensions: 'Diâmetro: 8cm | Altura: 9cm | 220g',
  },
  {
    id: '4',
    slug: 'planner-devocional-2025',
    name: 'Planner Devocional 2025 - "Caminho & Luz"',
    shortDescription: 'Planner anual com leitura bíblica diária, espaço para oração, metas espirituais e reflexões semanais.',
    description: `O planner devocional mais completo para 2025. Projetado para caminhar com você durante o ano todo, unindo organização e vida espiritual.

**Conteúdo:**
- Planejamento anual: metas espirituais, versículo do ano, projetos de serviço
- Visão mensal: calendário litúrgico católico (festas, solenidades, tempos), intenção do mês, hábitos
- Página semanal (53 semanas): leitura bíblica diária (plano de leitura anual), espaço para oração da manhã/noite, gratidão, pedido, reflexão
- Seções extras: registro de sacramentos, dízimo/oferta, livros lidos, retiros, direções espirituais
- 12 estudos temáticos mensais (oração, confiança, vocação, família, trabalho, sofrimento, Maria, Espírito Santo, etc.)

**Qualidade premium:** Capa dura em linho azul marinho com hot-stamping dourado, miolo em papel pólen 90g (escrita suave, sem fantasma), 2 fitas de cetim (azul e dourado), bolsinho final, cantoneiras metálicas. Fechamento elástico.

Tamanho A5 (14,8 x 21cm) — cabe na bolsa. 320 páginas.`,
    price: 127.00,
    images: [
      '/images/planner-2025-1.jpg',
      '/images/planner-2025-2.jpg',
      '/images/planner-2025-3.jpg',
    ],
    category: 'livros-devocionais',
    tags: ['planner', 'devocional', '2025', 'leitura bíblica', 'organização', 'presente'],
    verse: 'Ensina-nos a contar os nossos dias, para que alcancemos coração sábio.',
    verseRef: 'Salmo 90:12',
    inStock: true,
    featured: true,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/planner-2025',
    sku: 'ALT-PLN-001',
    weight: 0.52,
    dimensions: 'A5 (14,8 x 21cm) | 320 páginas',
  },
  {
    id: '5',
    slug: 'camisa-versiculo-jeremias',
    name: 'Camisa "Planos de Bem" - Jeremias 29:11',
    shortDescription: 'Camisa 100% algodão orgânico, modelagem confortável, estampa minimalista com Jeremias 29:11.',
    description: `Camisa unissex em algodão orgânico certificado (GOTS), fio 30.1 penteado — toque macio, caimento perfeito, durabilidade superior. Modelagem "comfort fit": nem justa, nem larga, veste bem todos os biotipos.

Estampa em silk-screen à base d'água (ecológico, toque zero) com o versículo: *"Porque sou eu que conheço os planos que tenho para vós, diz o Senhor; planos de bem e não de mal, para vos dar um futuro e uma esperança"* (Jr 29,11) em tipografia elegante, discreta no peito esquerdo. Na manga, pequeno detalhe: cruz minimalista + "Altar & Lar".

Disponível nas cores: Branco (estampa azul marinho), Azul Marinho (estampa dourada), Areia (estampa terracota). Tamanhos PP ao EG (consulte tabela de medidas).

Produção ética no Brasil. Parte da renda apoia projetos missionários.`,
    price: 79.90,
    images: [
      '/images/camisa-jeremias-1.jpg',
      '/images/camisa-jeremias-2.jpg',
    ],
    category: 'roupas-fé',
    tags: ['camisa', 'jeremias 29:11', 'algodão orgânico', 'versículo', 'unissex'],
    verse: 'Porque sou eu que conheço os planos que tenho para vós, diz o Senhor; planos de bem e não de mal.',
    verseRef: 'Jeremias 29:11',
    inStock: true,
    featured: false,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/camisa-jeremias',
    sku: 'ALT-CAM-001',
    weight: 0.18,
    dimensions: 'Ver tabela de medidas nas imagens',
  },
  {
    id: '6',
    slug: 'colar-cruz-minimalista',
    name: 'Colar Cruz Minimalista - Prata 925',
    shortDescription: 'Colar delicado com cruz minimalista em prata 925, corrente veneziana 45cm. Unissex.',
    description: `Colar delicado e atemporal. A cruz minimalista (1,2cm x 0,9cm) em prata 925 maciça tem acabamento polido espelhado — reflete a luz discretamente. A corrente veneziana de 45cm com extensor de 5cm (total 50cm) permite ajustar a altura ideal.

Fecho lagosta em prata 925. Peça hipoalergênica, sem níquel. Acompanha caixinha de presente em kraft com mensagem "Use como lembrete do Amor que tudo vence" e saquinho de flanela anti-oxidação.

Unissex. Perfeito para uso diário — no trabalho, nos estudos, na oração. Um sinal visível da fé no coração.`,
    price: 139.00,
    originalPrice: 179.00,
    images: [
      '/images/colar-cruz-1.jpg',
      '/images/colar-cruz-2.jpg',
    ],
    category: 'tercos-acessorios',
    tags: ['colar', 'cruz', 'prata 925', 'minimalista', 'unissex', 'presente'],
    verse: 'Se alguém quer vir após mim, negue-se a si mesmo, tome a sua cruz e siga-me.',
    verseRef: 'Mateus 16:24',
    inStock: true,
    featured: true,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/colar-cruz',
    sku: 'ALT-CLR-001',
    weight: 0.012,
    dimensions: 'Cruz: 1,2 x 0,9cm | Corrente: 45+5cm',
  },
  {
    id: '7',
    slug: 'kit-oracao-familia',
    name: 'Kit Oração em Família - Caixa Completa',
    shortDescription: 'Caixa com 1 terço, 1 vela, 1 livreto de orações, 1 quadro pequeno Sagrada Família e 5 cartões de versículos.',
    description: `O presente ideal para batizados, casamentos, crisma, dia das mães/pais, Natal ou "apenas porque amo vocês". Uma caixa kraft premium (25x18x8cm) com tampa magnetizada, forrada em tecido linho, contendo:

1. **Terço Família** - Contas de madeira de oliveira (símbolo de paz), medalha Sagrada Família
2. **Vela "Lar Abençoado"** - Cera de soja, aroma alecrim & cedro (proteção, acolhimento), 25h
3. **Livreto "Orações do Lar"** - 30 orações para momentos familiares (refeições, proteção, filhos, enfermos, gratidão)
4. **Mini Quadro Sagrada Família** - 10x15cm, madeira, para cabeceira ou oratório
5. **5 Cartões Versículos** - Cartões 10x15cm com versículos sobre família, para colocar na geladeira, espelho, Bíblia

Cartão personalizável: você escreve a dedicatória, nós imprimimos e colocamos na caixa. Frete grátis para todo Brasil.`,
    price: 197.00,
    images: [
      '/images/kit-familia-1.jpg',
      '/images/kit-familia-2.jpg',
    ],
    category: 'presentes-especiais',
    tags: ['kit', 'presente', 'família', 'oração', 'caixa', 'completo'],
    verse: 'Como é bom e agradável quando os irmãos vivem em união!',
    verseRef: 'Salmo 133:1',
    inStock: true,
    featured: false,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/kit-familia',
    sku: 'ALT-KIT-001',
    weight: 0.85,
    dimensions: 'Caixa: 25x18x8cm',
  },
  {
    id: '8',
    slug: 'imagem-nossa-senhora-gracas',
    name: 'Imagem Nossa Senhora das Graças - Resina Premium 30cm',
    shortDescription: 'Imagem em resina de alta definição, pintada à mão, 30cm. Detalhes das medalhas e raios de luz.',
    description: `Imagem devocional de Nossa Senhora das Graças em resina premium (não é gesso — não quebra fácil, não amarela). Altura 30cm, base oval 12x9cm.

Pintura artesanal em tinta acrílica de qualidade artística: manto azul celeste com detalhes em ouro, vestido branco pérola, véu translúcido. As medalhas milagrosas nas mãos abertas têm aplicação de prata verdadeira. Os raios de luz saindo das mãos são feitos com resina translúcida pigmentada — efeito luminoso realista.

Base com feltro antiderrapante. Acompanha certificado de bênção e livreto com a história das aparições a Santa Catarina Labouré e a oração da Medalha Milagrosa.

Ideal para oratórios, nichos, aparadores. Tamanho imponente sem pesar no ambiente.`,
    price: 168.00,
    originalPrice: 219.00,
    images: [
      '/images/imagem-gracas-1.jpg',
      '/images/imagem-gracas-2.jpg',
    ],
    category: 'decoracao-altares',
    tags: ['imagem', 'nossa senhora das graças', 'resina', 'pintada à mão', '30cm'],
    verse: 'Ó Maria, concebida sem pecado, rogai por nós que recorremos a vós.',
    verseRef: 'Oração da Medalha Milagrosa',
    inStock: true,
    featured: false,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/imagem-gracas',
    sku: 'ALT-IMG-001',
    weight: 1.4,
    dimensions: 'Altura: 30cm | Base: 12x9cm',
  },
  {
    id: '9',
    slug: 'biblia-estudo-catolica',
    name: 'Bíblia de Estudo Católica - Capa Luxo',
    shortDescription: 'Tradução CNBB, notas de estudo, mapas, concordância, capa em couro sintético premium com fecho.',
    description: `A Bíblia de estudo mais completa em português. Tradução oficial da CNBB (2023), com:
- +15.000 notas de estudo teológico, histórico, literário
- Introdução a cada livro (autor, data, tema, estrutura)
- 80 mapas coloridos e cronologias
- Concordância temática (2.000+ temas)
- Leituras litúrgicas dominicais (3 anos)
- Índice doutrinário católico
- 16 páginas de mapas bíblicos em cores

**Acabamento Luxo:** Capa em couro sintético premium (textura grão de couro) azul marinho, hot-stamping dourado na cruz e título, fecho magnético discreto, 3 fitas de cetim (azul, dourado, vermelho), papel bíblia 40g branco (alta opacidade), cantoneiras douradas. Corte dourado nas 3 faces.

Tamanho médio (14x21cm) — portátil e legível. 2.400 páginas. Caixa presenteável.`,
    price: 289.00,
    images: [
      '/images/biblia-estudo-1.jpg',
      '/images/biblia-estudo-2.jpg',
    ],
    category: 'livros-devocionais',
    tags: ['bíblia', 'estudo', 'católica', 'cnbb', 'couro', 'luxo', 'presente'],
    verse: 'Toda a Escritura é inspirada por Deus e útil para o ensino, para a repreensão, para a correção.',
    verseRef: '2 Timóteo 3:16',
    inStock: true,
    featured: true,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/biblia-estudo',
    sku: 'ALT-BIB-001',
    weight: 1.1,
    dimensions: '14x21cm | 2.400 páginas',
  },
  {
    id: '10',
    slug: 'pulseira-dezena-madeira',
    name: 'Pulseira Dezena - Madeira de Oliveira & Metal',
    shortDescription: 'Pulseira elástica com 10 contas de madeira de oliveira de Belém e cruz em metal antique.',
    description: `Pulseira "dezena" (10 contas) para oração rápida do terço em qualquer lugar. Contas de 8mm em madeira de oliveira autêntica de Belém — madeira abençoada da Terra Santa, leve, aromática naturalmente, que escurece lindamente com o uso.

Cruz em metal zamac com banho antique (envelhecido), detalhes em relevo. Elástico de silicone médico ultra-resistente (testado 10.000 ciclos). Ajusta-se a pulsos de 15 a 20cm.

Acompanha cartão com "Como rezar a dezena" e saquinho de juta. Unissex. Discreta para uso diário — no pulso ou no bolso.`,
    price: 42.00,
    images: [
      '/images/pulseira-dezena-1.jpg',
      '/images/pulseira-dezena-2.jpg',
    ],
    category: 'tercos-acessorios',
    tags: ['pulseira', 'dezena', 'madeira de oliveira', 'belém', 'terra santa', 'oração'],
    verse: 'Orai sem cessar.',
    verseRef: '1 Tessalonicenses 5:17',
    inStock: true,
    featured: false,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/pulseira-dezena',
    sku: 'ALT-PLS-001',
    weight: 0.018,
    dimensions: 'Contas: 8mm | Cruz: 1,5cm | Pulso: 15-20cm',
  },
  {
    id: '11',
    slug: 'moletom-fiel',
    name: 'Moletom "Fiel" - Conforto Premium',
    shortDescription: 'Moletom felpado 340g, modelagem oversized, bordado "Fiel" no peito e versículo nas costas.',
    description: `Moletom premium para os dias de oração no frio. Tecido 100% algodão felpado 340g/m² — encorpado, quente, durável. Modelagem oversized contemporânea: ombros caídos, manga longa, caimento solto.

**Detalhes:** Bordado "Fiel" no peito esquerdo (fio dourado metálico, relevo 3mm). Nas costas, versículo bordado na barra: *"O Senhor é fiel em todas as suas promessas"* (Sl 145,13) em tipografia manuscrita delicada. Etiqueta tecida "Altar & Lar" na barra lateral.

Cores: Azul marinho (bordado dourado), Cinza mescla (bordado azul marinho), Creme (bordado terracota). Tamanhos P ao GG.

Pré-encolhido. Lavagem normal. Produção nacional ética.`,
    price: 149.00,
    images: [
      '/images/moletom-fiel-1.jpg',
      '/images/moletom-fiel-2.jpg',
    ],
    category: 'roupas-fé',
    tags: ['moletom', 'fiel', 'oversized', 'bordado', 'algodão', 'inverno'],
    verse: 'O Senhor é fiel em todas as suas promessas e bondoso em tudo o que faz.',
    verseRef: 'Salmo 145:13',
    inStock: true,
    featured: false,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/moletom-fiel',
    sku: 'ALT-MLT-001',
    weight: 0.65,
    dimensions: 'Ver tabela de medidas nas imagens',
  },
  {
    id: '12',
    slug: 'incensario-ceramica',
    name: 'Incensário Cerâmica Artesanal - Modelo "Nuvem"',
    shortDescription: 'Incensário em cerâmica artesanal, esmalte reativo azul/cinza, suporte para vareta e cone. Feito no Brasil.',
    description: `Incensário exclusivo, modelado e esmaltado à mão por ceramista brasileira. Cada peça é única — o esmalte reativo cria efeitos de "nuvem" em tons de azul celeste, cinza pedra e branco pérola, evocando a glória de Deus.

Design funcional: furo central para vareta, cavidade lateral para cone de incenso, base larga e estável. Dimensões pensadas para capturar toda a cinza sem sujar a superfície.

Cerâmica de alta queima (1240°C) — impermeável, durável, lavável. Acompanha 1 caixa de varetas de incenso "Oração" (áloes, mirra, benjoim) e saquinho de tecido.

Peça assinada pelo artesão. Parte da renda apoia ateliê-escola de cerâmica em comunidade carente.`,
    price: 78.00,
    images: [
      '/images/incensario-nuvem-1.jpg',
      '/images/incensario-nuvem-2.jpg',
    ],
    category: 'velas-incensos',
    tags: ['incensário', 'cerâmica', 'artesanal', 'brasileiro', 'único', 'incenso'],
    verse: 'Suba a minha oração como incenso diante de ti.',
    verseRef: 'Salmo 141:2',
    inStock: true,
    featured: false,
    tiktokShopUrl: 'https://www.tiktok.com/shop/altarelar/product/incensario-nuvem',
    sku: 'ALT-INC-001',
    weight: 0.32,
    dimensions: 'Diâmetro: 11cm | Altura: 3,5cm',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category === categorySlug && p.inStock)
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((p) => p.featured && p.inStock).slice(0, limit)
}

export function getAllProducts(): Product[] {
  return products.filter((p) => p.inStock)
}

export function getAllProductSlugs(): string[] {
  return products.filter((p) => p.inStock).map((p) => p.slug)
}

export function getRelatedProducts(productId: string, category: string, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== productId && p.category === category && p.inStock)
    .slice(0, limit)
}
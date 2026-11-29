# Altar & Lar — Site de Produtos Religiosos

Site institucional e catálogo de produtos para **Altar & Lar**, marca de produtos religiosos que vende via **TikTok Shop** (dropshipping).

**Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Cloudflare Pages

---

## 🚀 Início Rápido

### Pré-requisitos
- Node.js 18+ 
- npm ou bun
- Conta GitHub (gratuita)
- Conta Cloudflare (gratuita)

### Instalação local
```bash
# 1. Entre na pasta
cd altar-e-lar

# 2. Instale dependências
npm install
# ou: bun install

# 3. Rode em desenvolvimento
npm run dev
# Abre em http://localhost:3000
```

---

## 🎨 Design System (já configurado)

### Cores
```css
--altar-navy: #1B2A4A        /* Primária - textos, fundos escuros */
--altar-gold: #C8A951        /* Secundária - destaques, CTAs */
--altar-gold-vibrant: #D4A843 /* CTAs principais */
--altar-warm: #FAF8F5        /* Fundo principal */
--altar-text: #1A1A2E        /* Texto principal */
--altar-border: #E8E4DD      /* Bordas, divisores */
```

### Tipografia
- **Títulos:** Playfair Display (serifada, elegante)
- **Corpo:** Inter (legível, moderna)  
- **Versículos:** Cormorant Garamond (itálico, especial)

### Componentes prontos
- `Button` (primary, secondary, ghost, outline)
- `Card` (default, product, category)
- `ProductCard` (com imagem, preço, versículo, botão TikTok Shop)
- `CategoryGrid` (grid responsivo de categorias)
- `Hero` (seção principal da home)
- `TikTokShopButton` (link direto para produto no TikTok Shop)
- `SocialProof` (depoimentos + estatísticas)
- `Header` / `Footer` completos

---

## 📁 Estrutura do Projeto

```
altar-e-lar/
├── app/
│   ├── api/
│   │   ├── newsletter/route.ts    # API inscrição newsletter
│   │   └── contact/route.ts       # API formulário contato
│   ├── categoria/[slug]/page.tsx  # Página de categoria
│   ├── produto/[id]/page.tsx      # Página de produto
│   ├── sobre/page.tsx             # Nossa história
│   ├── contato/page.tsx           # Contato + FAQ + Políticas
│   ├── globals.css                # Design system + Tailwind
│   ├── layout.tsx                 # Layout raiz + SEO
│   └── page.tsx                   # Home
├── components/
│   ├── ui/                        # Button, Card
│   ├── ProductCard.tsx
│   ├── CategoryGrid.tsx
│   ├── Hero.tsx
│   ├── TikTokShopButton.tsx
│   ├── SocialProof.tsx
│   ├── Header.tsx
│   └── Footer.tsx
├── lib/
│   ├── products.ts                # Catálogo (12 produtos mock)
│   ├── categories.ts              # 6 categorias
│   └── utils.ts                   # Helpers (preço, WhatsApp, etc.)
├── public/images/                 # Imagens (coloque as reais aqui)
├── tailwind.config.ts             # Tokens de design
├── next.config.js                 # Config export estático
├── wrangler.toml                  # Deploy Cloudflare Pages
└── package.json
```

---

## 🛍️ Catálogo Atual (Mock)

| ID | Produto | Categoria | Preço | Destaque |
|----|---------|-----------|-------|----------|
| 1 | Terço Nossa Senhora Aparecida | Terços | R$ 89,90 | ✅ |
| 2 | Quadro Sagrada Família | Decoração | R$ 247,00 | ✅ |
| 3 | Vela "Paz do Senhor" | Velas | R$ 58,00 | |
| 4 | Planner Devocional 2025 | Livros | R$ 127,00 | ✅ |
| 5 | Camisa "Planos de Bem" | Roupas | R$ 79,90 | |
| 6 | Colar Cruz Minimalista | Terços | R$ 139,00 | ✅ |
| 7 | Kit Oração em Família | Presentes | R$ 197,00 | |
| 8 | Imagem N. Sra. das Graças | Decoração | R$ 168,00 | |
| 9 | Bíblia de Estudo Católica | Livros | R$ 289,00 | ✅ |
| 10 | Pulseira Dezena Oliveiro | Terços | R$ 42,00 | |
| 11 | Moletom "Fiel" | Roupas | R$ 149,00 | |
| 12 | Incensário Cerâmica "Nuvem" | Velas | R$ 78,00 | |

**Para usar produtos reais:** Edite `lib/products.ts` e `lib/categories.ts` com seus dados reais (SKU, preços, URLs do TikTok Shop, imagens).

---

## 🌐 Deploy no Cloudflare Pages (Gratuito)

### Opção A: Via Dashboard (mais fácil)

1. **Faça push para GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Altar & Lar site"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/altar-e-lar.git
   git push -u origin main
   ```

2. **No Cloudflare Dashboard:**
   - Acesse [dash.cloudflare.com](https://dash.cloudflare.com) → **Pages** → **Create a project**
   - Conecte seu GitHub → Selecione o repo `altar-e-lar`
   - Configurações de build:
     ```
     Build command: npm run build
     Build output directory: .vercel/output/static
     Root directory: (deixe vazio)
     ```
   - Variáveis de ambiente (se precisar): nenhuma obrigatória
   - **Deploy!** → Seu site fica em `https://altar-e-lar.pages.dev`

### Opção B: Via Wrangler CLI

```bash
# 1. Instale Wrangler
npm install -g wrangler

# 2. Login
wrangler login

# 3. Build local
npm run build

# 4. Deploy
wrangler pages deploy .vercel/output/static --project-name=altar-e-lar
```

### Domínio próprio (opcional)
No dashboard do Cloudflare Pages → **Custom domains** → Adicione `www.seudominio.com.br` → Configure DNS (CNAME para `altar-e-lar.pages.dev`).

---

## ✅ Checklist Pós-Deploy

- [ ] Substitua imagens em `public/images/` por fotos reais dos produtos
- [ ] Atualize `lib/products.ts` com SKUs, preços e **URLs reais do TikTok Shop**
- [ ] Configure API de newsletter em `app/api/newsletter/route.ts` (Mailchimp, Brevo, ConvertKit...)
- [ ] Configure API de contato em `app/api/contact/route.ts` (envio de e-mail real)
- [ ] Adicione Google Analytics / Meta Pixel no `layout.tsx`
- [ ] Crie `public/og-image.jpg` (1200x630) para compartilhamento social
- [ ] Teste todos os botões "Comprar no TikTok Shop" → devem abrir seu TikTok Shop
- [ ] Configure WhatsApp real no `Header`, `Footer`, `Contato`, `ProductCard`

---

## 🔧 Scripts Úteis

```bash
npm run dev        # Desenvolvimento local (localhost:3000)
npm run build      # Build de produção (gera .vercel/output/static)
npm run start      # Preview do build local
npm run lint       # ESLint
npm run deploy     # Deploy via Wrangler (precisa build antes)
```

---

## 📱 Integração TikTok Shop

O site **não processa pagamentos** — é vitrine + autoridade. O fluxo:

```
TikTok (vídeo) → Link bio / Loja TikTok Shop
                    ↓
Site Altar & Lar (mais fotos, descrição, versículo, confiança)
                    ↓
Botão "Comprar no TikTok Shop" → Abre produto no app TikTok
                    ↓
Checkout nativo TikTok (Pix, cartão, boleto, parcelamento)
                    ↓
Você recebe pedido → Envia via dropshipping → TikTok repassa pagamento
```

**Vantagens:**
- Zero taxa de gateway no site
- Confiança do checkout TikTok (proteção ao comprador)
- Pixel TikTok rastreia conversão completa
- Frete e logística pelo seu fornecedor dropshipping

---

## 🎯 Próximos Passos Recomendados

1. **Fotos profissionais** → Use `higgsfield-product-photoshoot` ou `higgsfield-marketplace-cards` para gerar imagens dos 12 produtos
2. **Vídeos para TikTok** → Use `reels-sem-aparecer` (motor Editorial/Neon/Documentário) para criar 15-30 reels de lançamento
3. **Email marketing** → Configure Brevo (grátis até 300 emails/dia) ou MailerLite na API de newsletter
4. **SEO** → Adicione blog em `app/blog/` com artigos: "Como montar altar em casa", "Terço: como rezar", "Versículos para ansiedade"
5. **Analytics** → Google Analytics 4 + Meta Pixel + TikTok Pixel (eventos: view_content, add_to_cart, initiate_checkout)

---

## 📞 Suporte

- **Documentação Next.js:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Cloudflare Pages:** https://developers.cloudflare.com/pages/
- **TikTok Shop Seller Center:** https://seller.tiktokglobalshop.com/

---

**Feito com fé para abençoar lares brasileiros.** 🙏

*Altar & Lar — Fé que decora, amor que transforma.*
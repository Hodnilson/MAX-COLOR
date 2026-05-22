# Plano de Desenvolvimento — MAX COLOR Premium Showcase

> **Fonte:** Dados extraídos em tempo real do Google Stitch (MCP) · Projeto ID `17724782461347515380`  
> **Design System:** Apex Noir · **Gerado em:** 2026-05-22

---

## 1. Visão Geral e Estratégia de Produto

### Resumo Executivo

O **MAX COLOR Premium Showcase** é um site vitrine de alta fidelidade para uma empresa de serviços automotivos de pintura e customização. O projeto foi concebido com uma linguagem visual cinematic dark-mode ("Apex Noir"), posicionando a marca no segmento premium do setor automotivo. O design comunica controle, luxo e precisão técnica — diretamente alinhado ao perfil de clientes exigentes que valorizam acabamento e exclusividade.

### Público-Alvo

| Perfil         | Descrição                                                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Primário**   | Proprietários de veículos premium (25–55 anos) buscando serviços de repintura, envelopamento e customização de alto padrão |
| **Secundário** | Agências e revendedoras automotivas que terceirizam serviços de preparação de frota                                        |

### Proposta de Valor

> _"Transformamos superfícies em obras de engenharia visual."_

A interface age como um **showroom digital**: não vende diretamente, mas qualifica leads via portfólio de alto impacto e converte via formulário de contato com geração de orçamento.

### Pontos Focais de Conversão

1. **Seção Portfólio** → CTA "Ver Trabalho Completo" (geração de lead qualificado)
2. **Seção Serviços** → CTA "Solicitar Orçamento" (abertura de formulário)
3. **Página de Contato** → Formulário com envio direto + link para WhatsApp Business

---

## 2. Análise de UI/UX e Design System — Apex Noir

### 2.1 Paleta de Cores (Dark Mode — Modo Único)

| Token                       | Hex       | Uso                               |
| --------------------------- | --------- | --------------------------------- |
| `surface` / `background`    | `#131313` | Canvas base da aplicação          |
| `surface-container-lowest`  | `#0E0E0E` | Fundo deep — seções hero          |
| `surface-container`         | `#1F1F1F` | Cards e containers primários      |
| `surface-container-high`    | `#2A2A2A` | Cards elevados, modais            |
| `surface-container-highest` | `#353535` | Inputs, elements de topo          |
| `surface-bright`            | `#393939` | Navbar scrolled / overlays        |
| `primary`                   | `#ADC7FF` | Links, estados ativos             |
| `primary-container`         | `#4A8EFF` | Botões primários fill             |
| `on-surface`                | `#E2E2E2` | Texto principal                   |
| `on-surface-variant`        | `#C1C6D7` | Texto secundário / subtítulos     |
| `outline`                   | `#8B90A0` | Bordas ghost de baixa intensidade |
| `outline-variant`           | `#414754` | Separadores e divisórias sutis    |

> **Acento primário efetivo (CTAs):** `#007BFF` (Electric Blue) — override manual para máximo contraste e impacto visual.

### 2.2 Tipografia

| Escala               | Família        | Tamanho | Peso | Line-Height | Uso                             |
| -------------------- | -------------- | ------- | ---- | ----------- | ------------------------------- |
| `display-xl`         | Manrope        | 64px    | 800  | 1.1         | Hero Headlines Desktop          |
| `headline-lg`        | Manrope        | 40px    | 700  | 1.2         | Títulos de seção Desktop        |
| `headline-lg-mobile` | Manrope        | 32px    | 700  | 1.2         | Títulos de seção Mobile         |
| `headline-md`        | Manrope        | 24px    | 600  | 1.3         | Sub-títulos e nomes de serviço  |
| `body-lg`            | Manrope        | 18px    | 400  | 1.6         | Parágrafos descritivos          |
| `body-md`            | Manrope        | 16px    | 400  | 1.6         | Corpo de texto padrão           |
| `label-caps`         | JetBrains Mono | 12px    | 500  | 1.0         | Tags, metadados técnicos, chips |

**Letter-spacing:** `display-xl` usa `-0.02em`; `headline-lg` usa `-0.01em`; `label-caps` usa `+0.1em`.

### 2.3 Espaçamento e Grid

```
Unidade base:   4px
Gutter Mobile:  16px  |  Gutter Desktop: 32px
Margin Mobile:  20px  |  Margin Desktop: 80px
Section Gap:    120px (respiração entre seções)
Stack SM/MD/LG: 8px / 24px / 48px
```

- **Mobile:** Grid de 4 colunas, mobile-first
- **Desktop:** Grid de 12 colunas com margens de galeria

### 2.4 Elevação e Profundidade (Sistema Tonal)

| Nível             | Token                                   | Efeito                             |
| ----------------- | --------------------------------------- | ---------------------------------- |
| Level 0 — Base    | `#000000`                               | Canvas infinito — hero backgrounds |
| Level 1 — Surface | `#1A1A1A`                               | Cards, seções de conteúdo          |
| Level 2 — Overlay | `rgba(255,255,255,0.05)` + `blur(20px)` | Navbar glassmorphism               |
| Level 3 — Accent  | `#007BFF` outer-glow                    | Botões primários ativos            |

> **Regra crítica:** Sem `box-shadow` tradicionais. Profundidade é 100% por variação tonal de background.

### 2.5 Shape Language

| Token               | Valor      | Aplicação                         |
| ------------------- | ---------- | --------------------------------- |
| `rounded-sm`        | `0.125rem` | Chips menores, tags inline        |
| `rounded` (default) | `0.25rem`  | Inputs, containers                |
| `rounded-md`        | `0.375rem` | Cards de serviço                  |
| `rounded-lg`        | `0.5rem`   | Cards de portfólio, carrosséis    |
| `rounded-full`      | `9999px`   | Botões pill CTA de alta conversão |

### 2.6 Inventário de Componentes Críticos

- **`<HeroSection>`** — Background `#000`, radial gradient spotlight, `display-xl`, CTA pill azul
- **`<GlassNavbar>`** — `backdrop-filter: blur(20px)`, sticky on scroll, logo + links + CTA
- **`<ServiceCard>`** — `#1A1A1A` bg, image full-bleed com gradient overlay bottom-to-top, `headline-md`
- **`<PortfolioGrid>`** — Masonry ou CSS Grid, cards com `rounded-lg`, hover com glow azul
- **`<ContactForm>`** — Inputs com border `#1A1A1A` → Electric Blue no focus, JetBrains Mono placeholders
- **`<Tag/Chip>`** — JetBrains Mono caps, `rounded-sm`, borda `#007BFF` 1px
- **`<CTAButton>`** — Primary: fill azul. Secondary: ghost 1px azul. Ambos com `transition` suave
- **`<SectionLabel>`** — `label-caps` + `+0.1em` tracking, sempre Electric Blue

---

## 3. Arquitetura Técnica Recomendada

### 3.1 Tech Stack Front-end

**Framework escolhido: Next.js 14 com App Router**

**Justificativa:**

- O projeto possui 4 rotas distintas com necessidade de SEO (`/`, `/portfolio`, `/servicos`, `/contato`) — SSG nativo do Next.js é ideal
- O design system com glassmorphism e animações complexas não exige SSR dinâmico, mas se beneficia de Static Generation para performance máxima
- `next/image` resolve a otimização de imagens do portfólio automotivo (formato WebP, lazy loading, blur placeholder)

```
Stack:
├── Framework:      Next.js 14 (App Router)
├── Language:       TypeScript
├── Styling:        CSS Modules + CSS Custom Properties (tokens do Apex Noir)
├── Animations:     Framer Motion (micro-interações e page transitions)
├── Icons:          Lucide React
├── Forms:          React Hook Form + Zod (validação tipada)
├── Email/CRM:      Resend API ou Nodemailer (rota API Next.js)
└── Deploy:         Vercel (zero-config, CDN global)
```

### 3.2 Estilização

CSS Modules com variáveis CSS globais mapeando os tokens do Apex Noir:

```css
/* styles/tokens.css */
:root {
  /* Surfaces */
  --color-base: #000000;
  --color-surface: #131313;
  --color-surface-container: #1f1f1f;
  --color-surface-high: #2a2a2a;
  --color-surface-bright: #393939;

  /* Brand */
  --color-primary: #007bff;
  --color-primary-dim: #adc7ff;

  /* Typography */
  --color-on-surface: #e2e2e2;
  --color-on-surface-muted: #c1c6d7;

  /* Spacing */
  --space-unit: 4px;
  --section-gap: 120px;
  --margin-desktop: 80px;
  --margin-mobile: 20px;

  /* Typography scale */
  --font-display: 'Manrope', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

### 3.3 Gerenciamento de Estado

O projeto é um site vitrine estático — estado mínimo necessário:

| Necessidade                                | Solução                          |
| ------------------------------------------ | -------------------------------- |
| Estado do formulário de contato            | `React Hook Form` (local)        |
| Estado da navbar (scroll/mobile menu)      | `useState` + `useEffect` (local) |
| Estado do portfólio (filtro por categoria) | `useState` (local)               |
| Nenhuma autenticação ou dados globais      | Context API desnecessário        |

> **Decisão:** Sem Zustand, Redux ou React Query. A simplicidade do domínio não justifica overhead de gerenciamento global.

### 3.4 Integrações e APIs Inferidas

| Integração                | Endpoint / Serviço                          | Finalidade                            |
| ------------------------- | ------------------------------------------- | ------------------------------------- |
| **Formulário de Contato** | `POST /api/contact` → Resend API            | Envio de email com dados do lead      |
| **WhatsApp Business**     | Link `wa.me/` com mensagem pré-formatada    | Conversão direta via chat             |
| **Google Analytics 4**    | `next/script` + GA4                         | Rastreamento de conversões e sessões  |
| **Portfólio (Imagens)**   | CMS Headless (Sanity.io) ou pasta `/public` | Gerenciamento de trabalhos realizados |

---

## 4. Mapeamento de Funcionalidades por Tela

### Tela 1: Home / Landing Page

> _Mapeada como entrada principal — design hero cinematic_

**Funcionais (o que o sistema faz):**

- [ ] Hero section com headline animada (stagger entry via Framer Motion)
- [ ] Radial gradient spotlight por trás do visual principal
- [ ] Seção "Nossos Diferenciais" com ícones Electric Blue e counters animados
- [ ] Preview do portfólio (3–4 cards grid) com link para `/portfolio`
- [ ] CTA flutuante fixo no mobile ("Solicitar Orçamento" → âncora ao formulário)
- [ ] Navbar glassmorphism que muda de transparente para `surface-bright` no scroll

**Não-Funcionais:**

- LCP (Largest Contentful Paint) < 2.5s — hero image via `next/image` priority
- WCAG AA — contraste mínimo 4.5:1 em todo texto sobre fundos escuros
- SEO: `<title>`, `<meta description>`, OpenGraph tags

---

### Tela 2: Portfólio

> _Screens: `924c9c981a3a4b2d8a0bb9198ea51202` (Mobile) · `937d7e353dd34650b8ab58666b8753ea` (Desktop)_

**Funcionais:**

- [ ] Grid masonry de trabalhos realizados (antes/depois)
- [ ] Filtro por categoria: Repintura / Envelopamento / Polimento / Customização (Chips pill)
- [ ] Hover card: imagem expande + glow azul + título overlay fade-in
- [ ] Modal/Lightbox com imagem ampliada, título e descrição do serviço
- [ ] Paginação ou infinite scroll (mínimo 12 items por página)
- [ ] Lazy loading com blur placeholder

**Não-Funcionais:**

- Imagens em WebP, máx. 800kb por item
- Filtro com `aria-pressed` nos chips para acessibilidade
- Animations respeitam `prefers-reduced-motion`

---

### Tela 3: Serviços

> _Screens: `63e07f107ccf423c8314427007ace5a2` (Mobile) · `7abbdd9b3bd44bcea6b8586d7053ca52` (Desktop)_

**Funcionais:**

- [ ] Cards de serviço com imagem full-bleed + gradient overlay
- [ ] Cada card: nome do serviço (`headline-md`), descrição (`body-md`), preço médio (tag `label-caps`)
- [ ] CTA por card: "Saiba Mais" (ghost) + "Orçamento" (primary)
- [ ] Seção FAQ com accordion animado (perguntas frequentes por serviço)
- [ ] Tabela comparativa de pacotes (Essencial / Premium / Exclusivo)

**Não-Funcionais:**

- Markup semântico: `<article>` por card de serviço, `<h2>` para nome
- Schema.org `Service` para cada serviço (SEO rich snippet)

---

### Tela 4: Sobre Nós

> _Screens: `208d4fa56ef94747a1b7f4b8277db107` (Mobile) · `bb59b074b44143d0ae7d2f98634c1619` (Desktop)_

**Funcionais:**

- [ ] Hero com foto da equipe / oficina + headline institucional
- [ ] Timeline da história da empresa (scroll-triggered animations)
- [ ] Cards da equipe com foto, nome e especialidade
- [ ] Seção de certificações e parcerias (logos em filtro cinza → colorido no hover)
- [ ] Depoimentos de clientes (carrossel com auto-play e pause on hover)
- [ ] Counters animados: "X veículos transformados", "Y anos de experiência"

**Não-Funcionais:**

- Fotos de equipe com `alt` descritivo
- Counters com `IntersectionObserver` (só animam quando visíveis)

---

### Tela 5: Contato

> _Screens: `313e740579424cfca521f4bae4bb0fde` (Mobile) · `1e32bdc9b11e408eae0276dbbddc7076` (Desktop)_

**Funcionais:**

- [ ] Formulário: Nome, Telefone/WhatsApp, Serviço de Interesse (Select), Mensagem, Enviar
- [ ] Validação em tempo real (React Hook Form + Zod)
- [ ] Estado de loading no botão de envio (spinner + texto "Enviando...")
- [ ] Toast de sucesso / erro após envio
- [ ] Link direto para WhatsApp com mensagem pré-preenchida
- [ ] Mapa embed (Google Maps) com localização da oficina
- [ ] Horário de funcionamento com indicador "Aberto agora / Fechado"

**Não-Funcionais:**

- CSRF protection na rota API
- Honeypot field anti-spam
- `aria-live` no toast para leitores de tela
- Rate limiting: máx. 5 envios/IP/hora

---

## 5. Roadmap de Implementação

### Fase 1 — Setup e Design System (Semana 1)

- [ ] Inicializar projeto Next.js 14 com TypeScript
- [ ] Configurar ESLint + Prettier + Husky (pre-commit hooks)
- [ ] Criar `styles/tokens.css` com todos os tokens do Apex Noir
- [ ] Importar fontes: Manrope (100–800) + JetBrains Mono (400–700) via `next/font`
- [ ] Criar `styles/globals.css` com reset, utilities base e animações CSS
- [ ] Documentar Design System em Storybook (opcional para times maiores)

**Entregável:** Ambiente configurado, tokens documentados, preview de cores/tipografia rodando.

---

### Fase 2 — Componentes Base (Semana 2)

- [ ] `<Button>` — variants: primary, ghost, pill; states: hover, active, loading, disabled
- [ ] `<Tag/Chip>` — JetBrains Mono, bordas ghost azul, filterable
- [ ] `<GlassNavbar>` — glassmorphism, scroll behavior, mobile hamburger
- [ ] `<SectionLabel>` — label-caps + Electric Blue
- [ ] `<Card>` — base com variantes: service card, portfolio card
- [ ] `<Modal/Lightbox>` — portal com backdrop blur, fechamento por ESC/overlay
- [ ] `<Accordion>` — FAQ animado com Framer Motion
- [ ] `<Toast>` — success/error, posição fixed, auto-dismiss 5s
- [ ] `<ContactForm>` — campos + validação + submit handler

**Entregável:** Biblioteca de componentes funcional e acessível.

---

### Fase 3 — Montagem das Telas e Roteamento (Semana 3)

- [ ] Implementar layout global com `<GlassNavbar>` e `<Footer>`
- [ ] Montar `/` (Home) com hero, diferenciais, preview portfólio, CTA
- [ ] Montar `/portfolio` com grid, filtros e lightbox
- [ ] Montar `/servicos` com cards, FAQ e tabela comparativa
- [ ] Montar `/sobre` com timeline, equipe e depoimentos
- [ ] Montar `/contato` com formulário, mapa e WhatsApp link
- [ ] Configurar `next/link` prefetch e page transitions globais

**Entregável:** Aplicação navegável completa com conteúdo placeholder.

---

### Fase 4 — Integração de Lógica e APIs (Semana 4)

- [ ] Implementar `POST /api/contact` com Resend API + validação Zod server-side
- [ ] Conectar formulário ao endpoint com feedback de estado
- [ ] Implementar filtro de portfólio (client-side, sem requisição)
- [ ] Configurar `IntersectionObserver` para counters e scroll animations
- [ ] Integrar Google Analytics 4 com eventos customizados (form_submit, cta_click, portfolio_view)
- [ ] SEO: gerar `sitemap.xml` e `robots.txt` automáticos via Next.js
- [ ] Adicionar metadados Open Graph e Twitter Card por página

**Entregável:** Aplicação funcional com integrações de produção.

---

### Fase 5 — Polish, Responsividade e QA (Semana 5)

- [ ] Revisar e refinar todas as micro-animações (entry, hover, focus, exit)
- [ ] Testar breakpoints em todos os 8 layouts do Stitch (Mobile + Desktop por rota)
- [ ] Auditoria Lighthouse: Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 95
- [ ] Teste de formulário em produção (envio real de email)
- [ ] Testar `prefers-reduced-motion` e `prefers-color-scheme`
- [ ] Cross-browser: Chrome, Firefox, Safari, Edge
- [ ] Deploy em Vercel com domínio customizado e SSL
- [ ] Configurar redirects e headers de segurança (`next.config.js`)

**Entregável:** Produto em produção, auditado e aprovado.

---

## Sumário Executivo do Roadmap

| Fase            | Foco                    | Duração       | Esforço |
| --------------- | ----------------------- | ------------- | ------- |
| 1 — Setup       | Fundação e tokens       | 1 semana      | Baixo   |
| 2 — Componentes | Biblioteca reutilizável | 1 semana      | Alto    |
| 3 — Telas       | Montagem e navegação    | 1 semana      | Médio   |
| 4 — Integrações | APIs e lógica           | 1 semana      | Alto    |
| 5 — QA & Deploy | Qualidade e lançamento  | 1 semana      | Médio   |
| **Total**       |                         | **5 semanas** |         |

> **Equipe mínima sugerida:** 1 dev front-end sênior (lead) + 1 dev júnior (componentes e conteúdo). Para o prazo de 5 semanas com qualidade premium, considere também 1 QA dedicado nas últimas 2 fases.

---

_Documento gerado por análise direta do projeto no Google Stitch via MCP — Design System Apex Noir, 8 telas mapeadas em 4 rotas × 2 breakpoints (Mobile + Desktop)._

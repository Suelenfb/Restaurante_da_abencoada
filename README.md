# Restaurante da Abençoada

Site institucional do **Restaurante da Abençoada**, self-service de comida brasileira em São Bernardo do Campo (SP), desde 2016.

Página única com hero em vídeo, nossa história, cardápio em destaque, Instagram, endereço, horários e botão flutuante de WhatsApp. Responsivo para computador, tablets e celulares (Android e iOS), de 320 a 1920 px.

## Tecnologias

React 19 · TypeScript · TanStack Start (SSR) · Vite · CSS puro com variáveis · lucide-react

## Como rodar

Requer Node.js 20.19+ ou 22.12+.

```sh
npm install
npm run dev        # desenvolvimento (o endereço aparece no terminal, normalmente http://localhost:5173)
npm run build      # build de produção (saída em .output)
npm run preview    # testa o build localmente
```

Outros scripts: `npm run typecheck`, `npm run lint`, `npm run format`, `npm test`.

## Imagens necessárias

As imagens ficam em `src/assets/images/` e não vêm no repositório. Adicione estes arquivos antes de rodar:

| Arquivo                 | Uso                                         | Tamanho de referência |
| ----------------------- | ------------------------------------------- | --------------------- |
| `restaurant-logo.jpg`   | Logotipo no cabeçalho e no rodapé           | 108 × 71 px           |
| `restaurant-poster.jpg` | Capa do vídeo do hero e card "Self-service" | 1920 × 1080 px        |
| `costela-mandioca.jpg`  | Card "Costela com mandioca"                 | 738 × 415 px          |
| `galinha-caipira.jpg`   | Card "Galinha caipira"                      | 738 × 415 px          |

O vídeo do hero está em `src/assets/video/hero.mp4` e o favicon em `public/favicon.png`.

## Estrutura

```
src/
├── assets/          imagens e vídeo (importados pelos componentes)
├── components/
│   ├── layout/      cabeçalho, rodapé e botão flutuante de WhatsApp
│   ├── sections/    Hero, ValuesStrip, StorySection, MenuSection, InstagramBanner, VisitSection
│   └── ui/          Brand (logotipo) e ExternalLink
├── data/            textos e dados editáveis (contatos, endereço, horários, pratos)
├── hooks/           useBackgroundVideo (autoplay do hero)
├── lib/             formatação de endereço e página de erro do servidor
├── routes/          rotas (__root.tsx e index.tsx)
└── styles/          um arquivo CSS por seção, importados em index.css
```

## Onde editar

- **Telefone, Instagram, endereço, horários:** `src/data/site.ts`
- **Pratos do cardápio:** `src/data/dishes.ts`
- **Cores e fontes:** `src/styles/tokens.css`
- **Textos de cada seção:** componentes em `src/components/sections/`

## Vídeo do hero

O vídeo toca mudo, inline, em loop e com capa (poster), para funcionar no Safari/iOS e no Android. O autoplay só é ativado quando o visitante não pediu movimento reduzido no sistema, e o botão de pausa/reprodução fica sempre disponível.

## Publicação

O Nitro detecta a hospedagem automaticamente (Vercel, Netlify, Cloudflare etc.) durante o build. Para fixar um destino, edite `vite.config.ts`, por exemplo `nitro({ preset: "vercel" })`.

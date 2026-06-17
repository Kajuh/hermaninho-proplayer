# HERMANINHO · Site de Pro Player 🎮

Site completo (multi-página) de um jogador profissional de eSports, construído em **React + Vite + Tailwind CSS**. Tema dark/neon gamer, animações com Framer Motion e arte real dos jogos via CDNs públicos.

> Persona fictícia: **Hermaninho** — capitão e mid laner da AURORA Esports, atuando em **Dota 2, League of Legends, Counter-Strike 2 e Black Desert**.

## ✨ Páginas

| Rota | Página | Conteúdo |
|------|--------|----------|
| `/` | **Início** | Hero, stats, jogos em destaque, teaser sobre, conquistas, social |
| `/sobre` | **Sobre** | Bio, ficha, linha do tempo da carreira, setup/gear, specs do PC |
| `/jogos` | **Jogos** | Grid dos jogos favoritos + comparativo de rank/função |
| `/jogos/:slug` | **Detalhe do jogo** | Hero, estilo de jogo, números de assinatura, showcase de heróis |
| `/conquistas` | **Conquistas** | Hall da fama com troféus, tiers e premiações |
| `/contato` | **Contato** | Formulário funcional (client-side) + redes sociais e e-mails |

## 🚀 Como rodar

```bash
npm install      # instala as dependências
npm run dev      # ambiente de desenvolvimento (http://localhost:5173)
npm run build    # build de produção (pasta dist/)
npm run preview  # pré-visualiza o build de produção
```

## 🛠️ Stack

- **React 18** + **React Router 6** (navegação SPA)
- **Vite 5** (build/dev server)
- **Tailwind CSS 3** (design system custom em `tailwind.config.js` + `src/index.css`)
- **Framer Motion** (animações de entrada/scroll)
- **lucide-react** (ícones) + ícones de marca em SVG inline (`BrandIcons.jsx`)

## 📁 Estrutura

```
src/
├── components/      # Navbar, Footer, Layout, GameCard, SmartImage, ui, BrandIcons
├── data/            # profile.js (persona, conquistas) e games.js (jogos + imagens)
├── pages/           # Home, About, Games, GameDetail, Achievements, Contact, NotFound
├── App.jsx          # rotas
├── main.jsx         # entrada
└── index.css        # design system (Tailwind + utilitários custom)
```

## 🖼️ Imagens dos jogos

As artes vêm de CDNs públicos e estáveis:
- **Steam CDN** (`cdn.cloudflare.steamstatic.com`) → Dota 2, CS2 e Black Desert
- **Riot Data Dragon** (`ddragon.leagueoflegends.com`) → League of Legends

Caso alguma imagem falhe (offline/bloqueio de rede), o componente `SmartImage` mostra um placeholder com gradiente neon, mantendo o layout intacto.

## ✏️ Personalização

Quase todo o conteúdo é orientado a dados — edite **`src/data/profile.js`** e **`src/data/games.js`** para trocar nick, bio, redes sociais, jogos, ranks e conquistas sem mexer nos componentes.

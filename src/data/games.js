// ============================================================================
//  JOGOS FAVORITOS  —  imagens via CDNs públicos (Steam + Riot Data Dragon)
//  Todas as URLs foram validadas (HTTP 200). slug é usado nas rotas /jogos/:slug
// ============================================================================

export const games = [
  {
    slug: 'dota-2',
    name: 'Dota 2',
    studio: 'Valve',
    genre: 'MOBA',
    accent: '#e23636', // vermelho Dota
    accentSoft: 'rgba(226,54,54,0.22)',
    // Steam CDN (appid 570)
    hero: 'https://cdn.cloudflare.steamstatic.com/steam/apps/570/library_hero.jpg',
    poster: 'https://cdn.cloudflare.steamstatic.com/steam/apps/570/library_600x900.jpg',
    logo: 'https://cdn.cloudflare.steamstatic.com/steam/apps/570/logo.png',
    role: 'Mid Lane',
    rank: 'Immortal · Top 200 SA',
    mainHero: 'Invoker',
    hoursPlayed: '11.400h',
    since: '2017',
    tagline: 'O jogo que começou tudo. Mid lane, shotcalling e micro infinito.',
    description:
      'É o título de origem do Hermaninho e ainda o palco principal das grandes conquistas. Mid laner clássico, especialista em heróis de alta complexidade e leitura de teamfight.',
    signature: [
      { label: 'Hero assinatura', value: 'Invoker' },
      { label: 'Pool de mid', value: 'Storm · Puck · QoP' },
      { label: 'MMR', value: '~10.9k' },
      { label: 'Win rate ranked', value: '61%' },
    ],
    // retratos de heróis (dota_react CDN)
    showcase: [
      { name: 'Invoker', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png' },
      { name: 'Storm Spirit', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/storm_spirit.png' },
      { name: 'Puck', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png' },
      { name: 'Queen of Pain', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/queenofpain.png' },
    ],
  },
  {
    slug: 'league-of-legends',
    name: 'League of Legends',
    studio: 'Riot Games',
    genre: 'MOBA',
    accent: '#1e9de3',
    accentSoft: 'rgba(30,157,227,0.22)',
    // Riot Data Dragon splash arts
    hero: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_0.jpg',
    poster: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zed_0.jpg',
    logo: null,
    role: 'Mid Lane',
    rank: 'Challenger · Top 0.01%',
    mainHero: 'Yasuo',
    hoursPlayed: '6.800h',
    since: '2019',
    tagline: 'Mid mecânico, roaming agressivo e controle de tempo de jogo.',
    description:
      'No LoL o Hermaninho transferiu o instinto de shotcaller para um mid mecânico e agressivo. Especialista em campeões de skill expression que ditam o ritmo das partidas.',
    signature: [
      { label: 'Main', value: 'Yasuo' },
      { label: 'Pool de mid', value: 'Zed · Ahri · Sylas' },
      { label: 'Pico de elo', value: 'Challenger 1.2k LP' },
      { label: 'KDA médio', value: '4.3' },
    ],
    showcase: [
      { name: 'Yasuo', img: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_0.jpg' },
      { name: 'Zed', img: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zed_0.jpg' },
      { name: 'Ahri', img: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg' },
      { name: 'Sylas', img: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sylas_0.jpg' },
    ],
  },
  {
    slug: 'counter-strike-2',
    name: 'Counter-Strike 2',
    studio: 'Valve',
    genre: 'FPS Tático',
    accent: '#f0a32a',
    accentSoft: 'rgba(240,163,42,0.22)',
    // Steam CDN (appid 730)
    hero: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_hero.jpg',
    poster: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_600x900.jpg',
    logo: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/logo.png',
    role: 'AWPer / IGL',
    rank: 'Premier 28.000+ Elo',
    mainHero: 'AWP',
    hoursPlayed: '4.200h',
    since: '2020',
    tagline: 'Mira de AWP, calls de bomb site e leitura econômica.',
    description:
      'O lado FPS do Hermaninho. Joga como AWPer e in-game leader, traduzindo a experiência de shotcaller dos MOBAs em chamadas de estratégia precisas no tático 5v5.',
    signature: [
      { label: 'Função', value: 'AWPer / IGL' },
      { label: 'Mapas fortes', value: 'Mirage · Inferno · Nuke' },
      { label: 'Premier', value: '28k+ Elo' },
      { label: 'HS%', value: '54%' },
    ],
    showcase: [
      { name: 'Counter-Strike 2', img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_600x900.jpg' },
      { name: 'Key Art', img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_hero.jpg' },
    ],
  },
  {
    slug: 'black-desert',
    name: 'Black Desert Online',
    studio: 'Pearl Abyss',
    genre: 'MMORPG / PvP',
    accent: '#caa15a',
    accentSoft: 'rgba(202,161,90,0.22)',
    // Steam CDN (appid 582660)
    hero: 'https://cdn.cloudflare.steamstatic.com/steam/apps/582660/library_hero.jpg',
    poster: 'https://cdn.cloudflare.steamstatic.com/steam/apps/582660/library_600x900.jpg',
    logo: 'https://cdn.cloudflare.steamstatic.com/steam/apps/582660/logo.png',
    role: 'PvP / Node War',
    rank: 'Guild Leader · Top Tier PvP',
    mainHero: 'Striker',
    hoursPlayed: '3.100h',
    since: '2021',
    tagline: 'Node wars, combos de combat-action e liderança de guilda.',
    description:
      'A paixão de MMORPG do Hermaninho. Lidera node wars em larga escala, com domínio do combat-action em tempo real e gestão de guilda em PvP de grande porte.',
    signature: [
      { label: 'Classe main', value: 'Striker' },
      { label: 'Secundária', value: 'Sorceress' },
      { label: 'Gearscore', value: '720 GS' },
      { label: 'Foco', value: 'Node / Siege War' },
    ],
    showcase: [
      { name: 'Black Desert', img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/582660/library_600x900.jpg' },
      { name: 'Key Art', img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/582660/library_hero.jpg' },
    ],
  },
]

export const getGameBySlug = (slug) => games.find((g) => g.slug === slug)

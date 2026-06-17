// ============================================================================
//  PERFIL DO PRO PLAYER  —  fonte única de verdade para textos e números
// ============================================================================

export const profile = {
  nick: 'Hermaninho',
  realName: 'Hermano Andrade',
  tagline: 'Pro Player · Mid Lane · Shotcaller',
  org: 'AURORA Esports',
  role: 'Capitão & Mid Laner',
  country: 'Brasil',
  flag: '🇧🇷',
  region: 'América do Sul',
  age: 23,
  basedIn: 'São Paulo, BR',
  yearsPro: 6,
  avatar:
    'https://images.unsplash.com/photo-1633613286991-611fe299c4be?q=80&w=1200&auto=format&fit=crop',
  bioShort:
    'Mid laner brasileiro e shotcaller da AURORA Esports. Seis anos de cena competitiva entre Dota 2, League of Legends, CS2 e Black Desert.',
  bioLong: [
    'Hermano "Hermaninho" Andrade começou cedo, ranqueando no topo dos servidores sul-americanos antes mesmo de assinar o primeiro contrato profissional. Conhecido pela leitura de mapa cirúrgica e pela calma sob pressão, virou o cérebro tático do elenco.',
    'Hoje atua como capitão e mid laner da AURORA Esports, liderando a equipe em majors internacionais. Quando não está em bootcamp, mantém um ritmo pesado de ranqueadas e streams, sempre estudando metas novas em mais de um título ao mesmo tempo.',
    'Sua filosofia é simples: fundamentos impecáveis, comunicação limpa e a disposição de errar rápido para acertar mais rápido ainda. É isso que o mantém relevante em quatro jogos completamente diferentes.',
  ],
  stats: [
    { label: 'Anos no profissional', value: '6+' },
    { label: 'Títulos conquistados', value: '23' },
    { label: 'Prize pool (carreira)', value: 'US$ 480k' },
    { label: 'Seguidores', value: '1.2M' },
  ],
  // Linha do tempo da carreira
  timeline: [
    {
      year: '2018',
      title: 'Estreia competitiva',
      text: 'Sobe ao topo do ranque SA em Dota 2 e é convocado para a primeira line-up amadora.',
    },
    {
      year: '2019',
      title: 'Primeiro contrato pro',
      text: 'Assina com uma organização da Liga SA e disputa o primeiro circuito oficial.',
    },
    {
      year: '2021',
      title: 'MVP regional',
      text: 'Eleito MVP do split e leva a equipe a uma final internacional pela primeira vez.',
    },
    {
      year: '2023',
      title: 'Capitão da AURORA',
      text: 'Recebe a braçadeira e assume o papel de shotcaller no elenco principal.',
    },
    {
      year: '2025',
      title: 'Top 4 mundial',
      text: 'Lidera a AURORA ao melhor resultado internacional da história da organização.',
    },
  ],
  // Setup / periféricos
  gear: [
    { type: 'Mouse', name: 'Logitech G Pro X Superlight 2', spec: 'DPI 800 · 1000Hz' },
    { type: 'Teclado', name: 'Wooting 60HE', spec: 'Switch analógico · Rapid Trigger' },
    { type: 'Monitor', name: 'ZOWIE XL2566K', spec: '24.5" · 360Hz · DyAc 2' },
    { type: 'Headset', name: 'Sennheiser HD 560S + Antlion', spec: 'Áudio open-back' },
    { type: 'Mousepad', name: 'Artisan Hien XSOFT', spec: 'XL · Controle' },
    { type: 'Cadeira', name: 'Secretlab Titan Evo', spec: 'Edição AURORA' },
  ],
  // Specs do PC
  rig: [
    { part: 'CPU', value: 'Ryzen 7 9800X3D' },
    { part: 'GPU', value: 'RTX 5080' },
    { part: 'RAM', value: '32GB DDR5 6000MHz' },
    { part: 'SSD', value: '2TB NVMe Gen4' },
  ],
  socials: [
    { name: 'Twitch', handle: '/hermaninho', url: 'https://twitch.tv', icon: 'twitch' },
    { name: 'YouTube', handle: '@hermaninho', url: 'https://youtube.com', icon: 'youtube' },
    { name: 'Twitter / X', handle: '@hermaninho', url: 'https://x.com', icon: 'twitter' },
    { name: 'Instagram', handle: '@hermaninho', url: 'https://instagram.com', icon: 'instagram' },
    { name: 'Discord', handle: 'discord.gg/aurora', url: 'https://discord.com', icon: 'discord' },
  ],
  contactEmail: 'contato@hermaninho.gg',
  bookingEmail: 'business@aurora.gg',
}

// Conquistas / linha de troféus
export const achievements = [
  {
    title: 'Campeão · South America Masters',
    game: 'Dota 2',
    year: '2025',
    place: '1º',
    prize: 'US$ 120.000',
    tier: 'S',
  },
  {
    title: 'Top 4 · International Major',
    game: 'Dota 2',
    year: '2025',
    place: '3-4º',
    prize: 'US$ 90.000',
    tier: 'S',
  },
  {
    title: 'Campeão · LoL Regional Finals',
    game: 'League of Legends',
    year: '2024',
    place: '1º',
    prize: 'US$ 60.000',
    tier: 'A',
  },
  {
    title: 'Vice · CS2 Premier Cup',
    game: 'Counter-Strike 2',
    year: '2024',
    place: '2º',
    prize: 'US$ 35.000',
    tier: 'A',
  },
  {
    title: 'Campeão · Node War Championship',
    game: 'Black Desert',
    year: '2023',
    place: '1º',
    prize: 'US$ 25.000',
    tier: 'B',
  },
  {
    title: 'MVP do Split',
    game: 'League of Legends',
    year: '2023',
    place: 'MVP',
    prize: '—',
    tier: 'A',
  },
  {
    title: 'Campeão · Copa SA Invitational',
    game: 'Dota 2',
    year: '2022',
    place: '1º',
    prize: 'US$ 40.000',
    tier: 'A',
  },
  {
    title: 'Top 500 Global · Ladder',
    game: 'Multi',
    year: '2021—2025',
    place: 'Top 500',
    prize: '—',
    tier: 'B',
  },
]

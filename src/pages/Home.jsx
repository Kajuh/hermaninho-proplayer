import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Trophy,
  Zap,
  Crosshair,
  Play,
  ChevronDown,
} from 'lucide-react'
import { profile, achievements } from '../data/profile'
import { games } from '../data/games'
import GameCard from '../components/GameCard'
import SmartImage from '../components/SmartImage'
import BrandIcon from '../components/BrandIcons'
import { Reveal, SectionHeading, StatCard, GlowDivider, TierBadge } from '../components/ui'

export default function Home() {
  return (
    <>
      {/* ===================== HERO ===================== */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
        {/* Arte de fundo: pôster do Dota com overlay */}
        <div className="absolute inset-0 -z-10">
          <SmartImage
            src={games[0].hero}
            alt=""
            accent="#a855f7"
            className="h-full w-full"
            imgClassName="object-cover opacity-30"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/60" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Texto */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="chip border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan"
            >
              <span className="h-2 w-2 animate-glow-pulse rounded-full bg-neon-cyan" />
              {profile.flag} {profile.org} · {profile.role}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-5 font-display text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
            >
              <span className="block text-white">Herma</span>
              <span className="block text-gradient">ninho</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 max-w-xl text-lg text-slate-300"
            >
              {profile.bioShort}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/jogos" className="btn-primary">
                Ver jogos favoritos <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contato" className="btn-ghost">
                <Play className="h-4 w-4" /> Contratar / Colab
              </Link>
            </motion.div>

            {/* Mini destaques */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm"
            >
              <div className="flex items-center gap-2 text-slate-300">
                <Trophy className="h-4 w-4 text-amber-400" /> 23 títulos
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Crosshair className="h-4 w-4 text-neon-cyan" /> 4 jogos competitivos
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Zap className="h-4 w-4 text-neon-violet" /> {profile.yearsPro}+ anos pro
              </div>
            </motion.div>
          </div>

          {/* Pôsteres flutuantes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto hidden h-[460px] w-full max-w-md lg:block"
          >
            <div className="ring-conic absolute left-1/2 top-0 w-52 -translate-x-1/2 animate-float overflow-hidden rounded-2xl shadow-card">
              <SmartImage src={games[1].poster} alt={games[1].name} accent={games[1].accent} className="aspect-[2/3]" loading="eager" />
            </div>
            <div className="absolute left-0 top-32 w-44 animate-float overflow-hidden rounded-2xl border border-white/10 shadow-card [animation-delay:-2s]">
              <SmartImage src={games[0].poster} alt={games[0].name} accent={games[0].accent} className="aspect-[2/3]" loading="eager" />
            </div>
            <div className="absolute right-0 top-40 w-44 animate-float overflow-hidden rounded-2xl border border-white/10 shadow-card [animation-delay:-4s]">
              <SmartImage src={games[2].poster} alt={games[2].name} accent={games[2].accent} className="aspect-[2/3]" loading="eager" />
            </div>
          </motion.div>
        </div>

        {/* Cue de scroll */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500">
          <ChevronDown className="h-6 w-6 animate-bounce" />
        </div>
      </section>

      {/* ===================== MARQUEE ===================== */}
      <div className="relative overflow-hidden border-y border-white/10 bg-ink-900/50 py-4">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-12 font-display text-sm font-bold uppercase tracking-[0.3em] text-slate-500">
              {['Dota 2', '★', 'League of Legends', '★', 'Counter-Strike 2', '★', 'Black Desert', '★', 'AURORA Esports', '★'].map((t, j) => (
                <span key={j} className={t === '★' ? 'text-neon-violet' : 'transition-colors hover:text-white'}>
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ===================== STATS ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {profile.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <StatCard value={s.value} label={s.label} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== JOGOS FAVORITOS ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Arsenal"
              title="Jogos favoritos"
              subtitle="Quatro títulos, quatro metas dominadas. Cada um com seu rank, função e heróis assinatura."
            />
            <Link to="/jogos" className="btn-ghost shrink-0">
              Todos os jogos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {games.map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.08}>
              <GameCard game={g} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== SOBRE (teaser) ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="ring-conic relative mx-auto max-w-md overflow-hidden rounded-3xl">
              <SmartImage
                src={profile.avatar}
                alt={profile.nick}
                className="aspect-[4/5] w-full"
                imgClassName="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <div className="font-display text-2xl font-black text-white">{profile.realName}</div>
                <div className="text-sm text-neon-cyan">{profile.tagline}</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Quem é" title="O cérebro por trás das calls" />
            <p className="mt-5 text-slate-400">{profile.bioLong[0]}</p>
            <p className="mt-4 text-slate-400">{profile.bioLong[1]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Shotcalling', 'Mid Lane', 'Mecânica de elite', 'Multi-game'].map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            <Link to="/sobre" className="btn-primary mt-8">
              Conhecer a história <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===================== CONQUISTAS (destaque) ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Vitrine"
            title="Conquistas em destaque"
            subtitle="Os resultados mais relevantes de uma carreira construída em quatro cenários diferentes."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {achievements.slice(0, 3).map((a, i) => (
            <Reveal key={a.title} delay={i * 0.1}>
              <div className="panel flex h-full flex-col gap-4 p-6">
                <div className="flex items-center justify-between">
                  <TierBadge tier={a.tier} />
                  <span className="font-display text-sm text-slate-500">{a.year}</span>
                </div>
                <div className="flex items-center gap-2 text-amber-400">
                  <Trophy className="h-5 w-5" />
                  <span className="font-display text-lg font-bold text-white">{a.place}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{a.title}</h3>
                <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4 text-sm">
                  <span className="text-slate-400">{a.game}</span>
                  <span className="font-semibold text-neon-cyan">{a.prize}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 text-center">
            <Link to="/conquistas" className="btn-ghost">
              Ver todas as conquistas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      <GlowDivider className="mx-auto max-w-7xl" />

      {/* ===================== CTA STREAM / SOCIAL ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="panel relative overflow-hidden p-8 text-center sm:p-14">
            <div className="absolute -left-20 top-0 h-60 w-60 rounded-full bg-neon-violet/20 blur-[100px]" />
            <div className="absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-neon-cyan/20 blur-[100px]" />
            <span className="eyebrow justify-center">Ao vivo & conteúdo</span>
            <h2 className="mt-4 text-3xl font-bold uppercase sm:text-5xl">
              Acompanhe cada <span className="text-gradient">partida</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Lives diárias de ranqueada, VODs comentados e os bastidores da rotina de um pro player. Escolha sua plataforma.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {profile.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-3 transition-all hover:-translate-y-0.5 hover:border-neon-cyan/50 hover:bg-white/10"
                >
                  <BrandIcon name={s.icon} className="h-5 w-5 text-slate-300 transition-colors group-hover:text-neon-cyan" />
                  <span className="text-left">
                    <span className="block text-sm font-semibold text-white">{s.name}</span>
                    <span className="block text-xs text-slate-500">{s.handle}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}

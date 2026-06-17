import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Clock, Calendar, Crosshair, Building2 } from 'lucide-react'
import { games, getGameBySlug } from '../data/games'
import SmartImage from '../components/SmartImage'
import { Reveal, SectionHeading } from '../components/ui'

export default function GameDetail() {
  const { slug } = useParams()
  const game = getGameBySlug(slug)

  if (!game) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-32 text-center sm:px-8">
        <h1 className="text-4xl font-bold">Jogo não encontrado</h1>
        <p className="mt-4 text-slate-400">Esse título não está no arsenal.</p>
        <Link to="/jogos" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" /> Voltar aos jogos
        </Link>
      </div>
    )
  }

  const idx = games.findIndex((g) => g.slug === slug)
  const next = games[(idx + 1) % games.length]
  const prev = games[(idx - 1 + games.length) % games.length]

  const facts = [
    { icon: Crosshair, label: 'Função', value: game.role },
    { icon: Calendar, label: 'Joga desde', value: game.since },
    { icon: Clock, label: 'Horas jogadas', value: game.hoursPlayed },
    { icon: Building2, label: 'Estúdio', value: game.studio },
  ]

  return (
    <>
      {/* HERO do jogo */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 h-[70vh]">
          <SmartImage
            src={game.hero}
            alt={game.name}
            accent={game.accent}
            className="h-full w-full"
            imgClassName="object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30" />
          <div
            className="absolute inset-0 opacity-40"
            style={{ background: `linear-gradient(to top, ${game.accentSoft}, transparent 50%)` }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
          <Link
            to="/jogos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-neon-cyan"
          >
            <ArrowLeft className="h-4 w-4" /> Todos os jogos
          </Link>
        </div>

        <div className="mx-auto flex min-h-[55vh] max-w-7xl items-end px-5 pb-12 pt-24 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="chip mb-4"
              style={{ color: game.accent, borderColor: `${game.accent}55` }}
            >
              {game.genre} · {game.studio}
            </span>
            <h1 className="font-display text-5xl font-black uppercase leading-none text-white sm:text-7xl">
              {game.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-300">{game.tagline}</p>
            <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-ink-950/60 px-5 py-3 backdrop-blur">
              <span className="text-xs uppercase tracking-widest text-slate-500">Rank atual</span>
              <span className="font-display font-bold text-white" style={{ color: game.accent }}>
                {game.rank}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fatos rápidos */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.06}>
              <div className="panel flex items-center gap-4 p-5">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                  style={{ background: game.accentSoft, color: game.accent }}
                >
                  <f.icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-500">{f.label}</div>
                  <div className="font-display font-bold text-white">{f.value}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Descrição + assinatura */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <SectionHeading eyebrow="Estilo de jogo" title={`Como o Hermaninho joga ${game.name}`} />
          <p className="mt-6 text-lg leading-relaxed text-slate-300">{game.description}</p>

          <h3 className="mt-10 font-heading text-sm font-semibold uppercase tracking-widest text-white">
            Números de assinatura
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {game.signature.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className="text-xs uppercase tracking-widest text-slate-500">{s.label}</div>
                <div className="mt-1 font-display text-xl font-bold text-white">{s.value}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="ring-conic overflow-hidden rounded-3xl"
            style={{ ['--accent']: game.accent }}
          >
            <SmartImage
              src={game.poster}
              alt={game.name}
              accent={game.accent}
              className="aspect-[3/4] w-full"
            />
          </div>
        </Reveal>
      </section>

      {/* Showcase de heróis / artes */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Pool"
            title={game.mainHero === 'AWP' ? 'Arsenal & mapas' : 'Heróis assinatura'}
          />
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {game.showcase.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08}>
              <div className="panel group overflow-hidden">
                <SmartImage
                  src={item.img}
                  alt={item.name}
                  accent={game.accent}
                  className="aspect-[3/4] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-110"
                />
                <div className="p-4">
                  <div className="font-display font-bold text-white">{item.name}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Navegação prev/next */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <Link to={`/jogos/${prev.slug}`} className="panel group flex items-center gap-4 p-5">
            <ArrowLeft className="h-5 w-5 text-slate-500 transition-colors group-hover:text-neon-cyan" />
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500">Anterior</div>
              <div className="font-display font-bold text-white">{prev.name}</div>
            </div>
          </Link>
          <Link
            to={`/jogos/${next.slug}`}
            className="panel group flex items-center justify-end gap-4 p-5 text-right"
          >
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500">Próximo</div>
              <div className="font-display font-bold text-white">{next.name}</div>
            </div>
            <ArrowRight className="h-5 w-5 text-slate-500 transition-colors group-hover:text-neon-cyan" />
          </Link>
        </div>
      </section>
    </>
  )
}

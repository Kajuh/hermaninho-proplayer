import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Gamepad2,
  Clock,
  Target,
  Trophy,
  Crosshair,
} from 'lucide-react'
import { profile } from '../data/profile'
import { games } from '../data/games'
import SmartImage from '../components/SmartImage'
import GameCard from '../components/GameCard'
import { Reveal, SectionHeading, StatCard, GlowDivider } from '../components/ui'

export default function Games() {
  // Resumo verdadeiro a partir dos dados reais
  const summary = [
    { value: `${games.length}`, label: 'Jogos competitivos' },
    { value: '25k+', label: 'Horas acumuladas' },
    { value: '4', label: 'Funções dominadas' },
    { value: profile.region, label: 'Região principal' },
  ]

  return (
    <>
      {/* ===================== CABEÇALHO ===================== */}
      <section className="relative overflow-hidden">
        {/* Arte de fundo esmaecida */}
        <div className="absolute inset-0 -z-10">
          <SmartImage
            src={games[0].hero}
            alt=""
            accent="#a855f7"
            className="h-full w-full"
            imgClassName="object-cover opacity-15"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/90 to-ink-950" />
          <div className="absolute inset-0 bg-grid opacity-40" />
        </div>

        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Arsenal"
              title="Jogos favoritos"
              subtitle="Quatro títulos competitivos, dominados em paralelo. De MOBA a FPS tático e MMORPG de larga escala — cada jogo com seu rank, função e rotina de treino."
            />
          </Reveal>

          {/* Faixa de resumo */}
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {summary.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <StatCard value={s.value} label={s.label} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== GRID PRINCIPAL ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <Gamepad2 className="h-5 w-5 text-neon-cyan" />
            <span className="font-display uppercase tracking-[0.25em] text-slate-300">
              {games.length} títulos no roster
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span>Clique para ver heróis, ranks e setup de cada jogo.</span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {games.map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.08}>
              <GameCard game={g} />
            </Reveal>
          ))}
        </div>
      </section>

      <GlowDivider className="mx-auto my-8 max-w-7xl" />

      {/* ===================== DE RELANCE (COMPARATIVO) ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Comparativo"
            title="De relance"
            subtitle="Função, rank e horas de cada título lado a lado. A leitura tática se traduz de um jogo para o outro."
          />
        </Reveal>

        {/* Cabeçalho da tabela (desktop) */}
        <Reveal delay={0.1}>
          <div className="mt-12 hidden grid-cols-12 gap-4 px-6 pb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 lg:grid">
            <div className="col-span-4">Jogo</div>
            <div className="col-span-2">Função</div>
            <div className="col-span-3">Rank atual</div>
            <div className="col-span-2">Horas</div>
            <div className="col-span-1 text-right">Gênero</div>
          </div>
        </Reveal>

        {/* Linhas: tabela no desktop, cards no mobile */}
        <div className="space-y-4">
          {games.map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.06}>
              <Link
                to={`/jogos/${g.slug}`}
                className="panel group block overflow-hidden p-5 sm:p-6"
                style={{ ['--accent']: g.accent }}
              >
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center lg:gap-4">
                  {/* Jogo + barra de cor */}
                  <div className="col-span-4 flex items-center gap-4">
                    <span
                      className="h-12 w-1.5 shrink-0 rounded-full"
                      style={{ background: g.accent }}
                    />
                    <div>
                      <h3 className="text-lg font-bold uppercase text-white">
                        {g.name}
                      </h3>
                      <p className="text-xs uppercase tracking-widest text-slate-500">
                        {g.studio} · desde {g.since}
                      </p>
                    </div>
                  </div>

                  {/* Função */}
                  <div className="col-span-2">
                    <div className="mb-1 text-xs uppercase tracking-widest text-slate-500 lg:hidden">
                      Função
                    </div>
                    <span
                      className="chip font-semibold"
                      style={{ color: g.accent, borderColor: `${g.accent}55` }}
                    >
                      <Target className="h-3 w-3" />
                      {g.role}
                    </span>
                  </div>

                  {/* Rank */}
                  <div className="col-span-3">
                    <div className="mb-1 text-xs uppercase tracking-widest text-slate-500 lg:hidden">
                      Rank atual
                    </div>
                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                      <Crosshair className="h-4 w-4 shrink-0 text-neon-cyan" />
                      {g.rank}
                    </span>
                  </div>

                  {/* Horas */}
                  <div className="col-span-2">
                    <div className="mb-1 text-xs uppercase tracking-widest text-slate-500 lg:hidden">
                      Horas
                    </div>
                    <span className="flex items-center gap-2 text-sm text-slate-300">
                      <Clock className="h-4 w-4 shrink-0 text-slate-500" />
                      {g.hoursPlayed}
                    </span>
                  </div>

                  {/* Gênero */}
                  <div className="col-span-1 flex items-center justify-between lg:justify-end">
                    <span className="text-xs uppercase tracking-widest text-slate-500 lg:hidden">
                      Gênero
                    </span>
                    <span className="chip">{g.genre}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== CTA FINAL ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Reveal>
          <div className="panel relative overflow-hidden p-8 text-center sm:p-14">
            <div className="absolute -left-20 top-0 h-60 w-60 rounded-full bg-neon-cyan/20 blur-[100px]" />
            <div className="absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-neon-violet/20 blur-[100px]" />
            <span className="eyebrow justify-center">
              <Trophy className="h-4 w-4" />
              Pronto para a próxima meta
            </span>
            <h2 className="mt-4 text-3xl font-bold uppercase sm:text-5xl">
              Quer me ver em <span className="text-gradient">ação</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Convites para campeonatos, parcerias de marca ou colaborações de
              conteúdo em qualquer um dos quatro títulos. Vamos conversar.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-8 flex flex-wrap justify-center gap-4"
            >
              <Link to="/contato" className="btn-primary">
                Entrar em contato <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/conquistas" className="btn-ghost">
                Ver conquistas <Trophy className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </section>
    </>
  )
}

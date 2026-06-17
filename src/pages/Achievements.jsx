import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Trophy,
  Medal,
  Crown,
  Star,
  Award,
  Calendar,
} from 'lucide-react'
import { profile, achievements } from '../data/profile'
import { Reveal, SectionHeading, StatCard, GlowDivider, TierBadge } from '../components/ui'

// Ícone de colocação conforme o resultado do troféu.
function placeIcon(place) {
  if (place === '1º') return Crown
  if (place === '2º') return Medal
  if (place === 'MVP') return Star
  return Trophy
}

// Legenda dos tiers exibida no topo da lista.
const TIER_LEGEND = [
  { tier: 'S', label: 'Lendário', desc: 'Títulos e top finishes internacionais.' },
  { tier: 'A', label: 'Elite', desc: 'Conquistas regionais e prêmios individuais.' },
  { tier: 'B', label: 'Notável', desc: 'Marcos de ladder e PvP de alto nível.' },
]

export default function Achievements() {
  // Agrupa os troféus por ano, ordenando do mais recente para o mais antigo.
  // Usa o primeiro bloco numérico do campo year como chave de ordenação.
  const groups = []
  achievements.forEach((a) => {
    const key = a.year
    let group = groups.find((g) => g.year === key)
    if (!group) {
      group = { year: key, sortKey: parseInt(String(a.year), 10) || 0, items: [] }
      groups.push(group)
    }
    group.items.push(a)
  })
  groups.sort((a, b) => b.sortKey - a.sortKey)

  // Destaques calculados de forma determinística a partir do array.
  const totalTitles = achievements.filter((a) => a.place === '1º').length
  const sTier = achievements.filter((a) => a.tier === 'S').length

  return (
    <>
      {/* ===================== CABEÇALHO ===================== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid opacity-[0.5] mask-fade-b" />
        <div className="absolute -left-20 top-0 -z-10 h-72 w-72 rounded-full bg-neon-violet/20 blur-[120px]" />
        <div className="absolute right-0 top-24 -z-10 h-72 w-72 rounded-full bg-neon-cyan/15 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Hall da fama"
              title="Conquistas"
              subtitle="Seis anos de cena competitiva traduzidos em troféus. Cada linha abaixo é uma final disputada, uma call certeira e um resultado conquistado em quatro jogos diferentes."
            />
          </Reveal>
        </div>
      </section>

      {/* ===================== FAIXA DE NÚMEROS ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Reveal delay={0}>
            <StatCard value={`${totalTitles}×`} label="Primeiros lugares" />
          </Reveal>
          <Reveal delay={0.08}>
            <StatCard value={profile.stats[1].value} label={profile.stats[1].label} />
          </Reveal>
          <Reveal delay={0.16}>
            <StatCard value={profile.stats[2].value} label={profile.stats[2].label} />
          </Reveal>
          <Reveal delay={0.24}>
            <StatCard value={`${sTier}`} label="Troféus tier S" />
          </Reveal>
        </div>
      </section>

      {/* ===================== LEGENDA DE TIERS ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Reveal>
          <div className="panel flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-neon-cyan" />
              <span className="font-display text-sm font-bold uppercase tracking-widest text-white">
                Sistema de tiers
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
              {TIER_LEGEND.map((t) => (
                <div key={t.tier} className="flex items-start gap-3">
                  <TierBadge tier={t.tier} />
                  <div>
                    <div className="text-sm font-semibold text-white">{t.label}</div>
                    <div className="text-xs text-slate-500">{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===================== LISTA DE TROFÉUS (timeline por ano) ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        {groups.map((group, gi) => (
          <div key={group.year} className="mb-12 last:mb-0">
            {/* Marcador de ano */}
            <Reveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="inline-flex items-center gap-2 chip border-neon-cyan/30 bg-neon-cyan/5 font-display text-sm font-bold uppercase tracking-widest text-neon-cyan">
                  <Calendar className="h-4 w-4" />
                  {group.year}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-neon-violet/40 to-transparent" />
                <span className="text-xs uppercase tracking-widest text-slate-500">
                  {group.items.length}{' '}
                  {group.items.length === 1 ? 'conquista' : 'conquistas'}
                </span>
              </div>
            </Reveal>

            {/* Linhas de troféu do ano */}
            <div className="space-y-4">
              {group.items.map((a, i) => {
                const PlaceIcon = placeIcon(a.place)
                const isS = a.tier === 'S'
                return (
                  <Reveal key={a.title} delay={i * 0.07}>
                    <motion.div
                      whileHover={{ x: 6 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                      className={`panel relative flex flex-col gap-4 overflow-hidden p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6 ${
                        isS
                          ? 'border-amber-400/30 hover:border-amber-400/60'
                          : ''
                      }`}
                    >
                      {/* Brilho dourado sutil para tier S */}
                      {isS && (
                        <div className="pointer-events-none absolute -left-10 top-0 h-full w-40 bg-amber-400/10 blur-3xl" />
                      )}

                      {/* Tier + colocação */}
                      <div className="flex shrink-0 items-center gap-4">
                        <TierBadge tier={a.tier} />
                        <div
                          className={`flex items-center gap-2 font-display text-lg font-black ${
                            isS ? 'text-amber-400' : 'text-white'
                          }`}
                        >
                          <PlaceIcon
                            className={`h-5 w-5 ${
                              isS ? 'text-amber-400' : 'text-neon-cyan'
                            }`}
                          />
                          {a.place}
                        </div>
                      </div>

                      {/* Título + jogo */}
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-bold text-white sm:text-lg">
                          {a.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span className="chip">{a.game}</span>
                          <span className="text-xs uppercase tracking-widest text-slate-500">
                            {a.year}
                          </span>
                        </div>
                      </div>

                      {/* Premiação */}
                      <div className="shrink-0 border-white/5 sm:border-l sm:pl-6 sm:text-right">
                        <div className="text-[0.65rem] uppercase tracking-[0.25em] text-slate-500">
                          Premiação
                        </div>
                        <div
                          className={`font-display text-lg font-extrabold ${
                            a.prize === '—' ? 'text-slate-500' : 'text-neon-cyan'
                          }`}
                        >
                          {a.prize}
                        </div>
                      </div>
                    </motion.div>
                  </Reveal>
                )
              })}
            </div>

            {gi < groups.length - 1 && (
              <GlowDivider className="mt-12 opacity-40" />
            )}
          </div>
        ))}
      </section>

      <GlowDivider className="mx-auto max-w-7xl" />

      {/* ===================== CTA FINAL ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="panel relative overflow-hidden p-8 text-center sm:p-14">
            <div className="absolute -left-20 top-0 h-60 w-60 rounded-full bg-amber-400/15 blur-[100px]" />
            <div className="absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-neon-cyan/20 blur-[100px]" />
            <span className="eyebrow justify-center">Próximo título</span>
            <h2 className="mt-4 text-3xl font-bold uppercase sm:text-5xl">
              Quer ver seu nome na <span className="text-gradient">vitrine</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Patrocínios, colabs e bootcamps. Se você tem um projeto competitivo de
              verdade, vamos construir a próxima conquista juntos.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contato" className="btn-primary">
                Fechar parceria <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/jogos" className="btn-ghost">
                Ver jogos favoritos
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}

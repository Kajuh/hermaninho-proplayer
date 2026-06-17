import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  MapPin,
  Building2,
  Crown,
  Calendar,
  Globe,
  Zap,
  Flag,
  Mouse,
  Keyboard,
  Monitor,
  Headphones,
  Gamepad2,
  Armchair,
  Cpu,
} from 'lucide-react'
import { profile } from '../data/profile'
import SmartImage from '../components/SmartImage'
import { Reveal, SectionHeading, GlowDivider } from '../components/ui'

// Ícone por tipo de periférico (fallback Gamepad2)
const gearIcons = {
  Mouse: Mouse,
  Teclado: Keyboard,
  Monitor: Monitor,
  Headset: Headphones,
  Mousepad: Gamepad2,
  Cadeira: Armchair,
}

export default function About() {
  // Ficha técnica do jogador (cards pequenos)
  const facts = [
    { icon: Building2, label: 'Organização', value: profile.org },
    { icon: Crown, label: 'Função', value: profile.role },
    { icon: Flag, label: 'País', value: `${profile.flag} ${profile.country}` },
    { icon: MapPin, label: 'Base', value: profile.basedIn },
    { icon: Calendar, label: 'Idade', value: `${profile.age} anos` },
    { icon: Globe, label: 'Região', value: profile.region },
    { icon: Zap, label: 'Experiência', value: `${profile.yearsPro} anos pro` },
  ]

  return (
    <>
      {/* ===================== CABEÇALHO ===================== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-40" />
        <div className="absolute -left-24 top-0 -z-10 h-72 w-72 rounded-full bg-neon-violet/15 blur-[120px]" />
        <div className="absolute -right-24 top-20 -z-10 h-72 w-72 rounded-full bg-neon-cyan/10 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Sobre"
              title={profile.realName}
              subtitle={profile.tagline}
            />
          </Reveal>
        </div>
      </section>

      {/* ===================== INTRO 2 COLUNAS ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Foto */}
          <Reveal>
            <div className="ring-conic relative mx-auto w-full max-w-md overflow-hidden rounded-3xl">
              <SmartImage
                src={profile.avatar}
                alt={profile.nick}
                accent="#a855f7"
                className="aspect-[4/5] w-full"
                imgClassName="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="chip border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan">
                  <span className="h-2 w-2 animate-glow-pulse rounded-full bg-neon-cyan" />
                  {profile.flag} {profile.org}
                </span>
                <div className="mt-3 font-display text-3xl font-black text-white">
                  {profile.nick}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Texto */}
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-3">
              <span className="chip">{profile.org}</span>
              <span className="chip">{profile.role}</span>
              <span className="chip">{profile.region}</span>
            </div>

            <div className="mt-6 space-y-5">
              {profile.bioLong.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed text-slate-300">
                  {p}
                </p>
              ))}
            </div>

            <Link to="/contato" className="btn-primary mt-8">
              Fechar uma parceria <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===================== FICHA TÉCNICA ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Ficha técnica"
            title="O essencial do jogador"
            subtitle="Os números e a identidade que definem o Hermaninho dentro e fora do servidor."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {facts.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={f.label} delay={i * 0.06}>
                <div className="panel flex h-full items-center gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-neon-cyan">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
                      {f.label}
                    </div>
                    <div className="mt-1 truncate font-display font-bold text-white">
                      {f.value}
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <GlowDivider className="mx-auto max-w-7xl" />

      {/* ===================== LINHA DO TEMPO ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Trajetória"
            title="Linha do tempo da carreira"
            subtitle="Do topo do ranque amador à braçadeira de capitão em palco internacional."
          />
        </Reveal>

        <div className="relative mt-12">
          {/* Linha neon vertical */}
          <div className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-neon-cyan via-neon-violet to-fuchsia-500/40 sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-8">
            {profile.timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.08}>
                <div
                  className={`relative flex items-start gap-6 pl-12 sm:w-1/2 sm:pl-0 ${
                    i % 2 === 0
                      ? 'sm:ml-auto sm:pl-12'
                      : 'sm:mr-auto sm:flex-row-reverse sm:pr-12 sm:text-right'
                  }`}
                >
                  {/* Bolinha */}
                  <span className="absolute left-4 top-2 -translate-x-1/2 sm:left-0">
                    <span
                      className={`relative grid h-4 w-4 place-items-center rounded-full bg-ink-950 ring-2 ring-neon-cyan ${
                        i % 2 === 0 ? 'sm:-translate-x-1/2' : 'sm:translate-x-[-50%] sm:left-auto sm:right-0'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-neon-cyan" />
                    </span>
                  </span>

                  <div className="panel w-full p-6">
                    <div className="font-display text-2xl font-black text-gradient">
                      {item.year}
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GlowDivider className="mx-auto max-w-7xl" />

      {/* ===================== SETUP / GEAR ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Bastidores"
            title="Setup & Gear"
            subtitle="Cada periférico escolhido para extrair o máximo de consistência em qualquer título."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.gear.map((g, i) => {
            const Icon = gearIcons[g.type] || Gamepad2
            return (
              <Reveal key={g.type} delay={i * 0.06}>
                <div className="panel flex h-full flex-col gap-4 p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-neon-violet">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500">
                      {g.type}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {g.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{g.spec}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ===================== SPECS DO PC ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Reveal>
          <div className="panel relative overflow-hidden p-6 sm:p-8">
            <div className="absolute -right-16 top-0 h-48 w-48 rounded-full bg-neon-cyan/10 blur-[90px]" />
            <div className="flex items-center gap-3">
              <Cpu className="h-5 w-5 text-neon-cyan" />
              <span className="eyebrow !text-slate-300">Ficha do PC</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {profile.rig.map((r, i) => (
                <motion.div
                  key={r.part}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center"
                >
                  <div className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-neon-cyan">
                    {r.part}
                  </div>
                  <div className="mt-2 font-display font-bold text-white">
                    {r.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===================== CTA FINAL ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Reveal>
          <div className="panel relative overflow-hidden p-8 text-center sm:p-14">
            <div className="absolute -left-20 top-0 h-60 w-60 rounded-full bg-neon-violet/20 blur-[100px]" />
            <div className="absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-neon-cyan/20 blur-[100px]" />
            <span className="eyebrow justify-center">Vamos conversar</span>
            <h2 className="mt-4 text-3xl font-bold uppercase sm:text-5xl">
              Pronto para <span className="text-gradient">jogar junto?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Patrocínios, colaborações de conteúdo ou bootcamp: o canal está
              aberto para quem quer construir algo de alto nível.
            </p>
            <Link to="/contato" className="btn-primary mt-8">
              Fechar uma parceria <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}

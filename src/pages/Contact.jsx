import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  MapPin,
  Send,
  Check,
  Clock,
  MessageCircle,
  Building2,
  ArrowRight,
} from 'lucide-react'
import { profile } from '../data/profile'
import BrandIcon from '../components/BrandIcons'
import { Reveal, SectionHeading, GlowDivider } from '../components/ui'

const SUBJECTS = [
  'Parceria/Patrocínio',
  'Colaboração de conteúdo',
  'Imprensa/Entrevista',
  'Outro',
]

export default function Contact() {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    assunto: SUBJECTS[0],
    mensagem: '',
  })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.nome.trim() || !form.email.trim() || !form.mensagem.trim()) {
      setError('Preencha nome, e-mail e mensagem para enviar.')
      return
    }
    // Sem request real — feedback de sucesso no client.
    setError('')
    setSent(true)
    setForm({ nome: '', email: '', assunto: SUBJECTS[0], mensagem: '' })
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 focus:border-neon-cyan/60 focus:outline-none focus:ring-2 focus:ring-neon-cyan/30'
  const labelClass =
    'mb-2 block text-xs font-heading font-semibold uppercase tracking-[0.2em] text-slate-400'

  return (
    <>
      {/* ===================== TOPO ===================== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid opacity-60" />
        <div className="absolute -left-20 top-0 -z-10 h-72 w-72 rounded-full bg-neon-violet/20 blur-[120px]" />
        <div className="absolute -right-24 top-20 -z-10 h-72 w-72 rounded-full bg-neon-cyan/15 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Fale comigo"
              title="Contato"
              subtitle="Parcerias, patrocínios, colaborações de conteúdo, entrevistas ou contratação para eventos e bootcamps — me chama. Respondo pessoalmente cada mensagem que chega."
            />
          </Reveal>
        </div>
      </section>

      {/* ===================== FORM + INFO ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* COLUNA ESQUERDA — FORMULÁRIO */}
          <Reveal>
            <div className="panel p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-neon-cyan">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    Envie uma mensagem
                  </h3>
                  <p className="text-xs text-slate-500">
                    Preenche os campos e eu retorno o quanto antes.
                  </p>
                </div>
              </div>

              <GlowDivider className="my-6" />

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-4 rounded-2xl border border-neon-cyan/30 bg-neon-cyan/5 px-6 py-12 text-center"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-neon-cyan to-neon-violet text-ink-950 shadow-neon">
                    <Check className="h-7 w-7" strokeWidth={3} />
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-bold uppercase text-white">
                      Mensagem enviada!
                    </h4>
                    <p className="mt-2 max-w-sm text-sm text-slate-400">
                      Valeu pelo contato. Retorno em até 48h no e-mail informado.
                      Para assuntos urgentes, manda direto no Discord.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="btn-ghost mt-2"
                  >
                    Enviar outra <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="nome" className={labelClass}>
                        Nome
                      </label>
                      <input
                        id="nome"
                        name="nome"
                        type="text"
                        autoComplete="name"
                        value={form.nome}
                        onChange={update('nome')}
                        placeholder="Seu nome ou marca"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        E-mail
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={update('email')}
                        placeholder="voce@exemplo.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="assunto" className={labelClass}>
                      Assunto
                    </label>
                    <select
                      id="assunto"
                      name="assunto"
                      value={form.assunto}
                      onChange={update('assunto')}
                      className={`${inputClass} appearance-none`}
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s} className="bg-ink-900 text-white">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="mensagem" className={labelClass}>
                      Mensagem
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      rows={5}
                      value={form.mensagem}
                      onChange={update('mensagem')}
                      placeholder="Conta o contexto, prazos e o que você precisa..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                    >
                      {error}
                    </p>
                  )}

                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Enviar mensagem <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* COLUNA DIREITA — INFO DE CONTATO */}
          <div className="space-y-6">
            {/* E-mails */}
            <Reveal delay={0.05}>
              <div className="panel p-6 sm:p-8">
                <span className="eyebrow">
                  <span className="h-px w-8 bg-neon-cyan/60" />
                  Canais diretos
                </span>
                <h3 className="mt-4 font-display text-xl font-bold uppercase text-white">
                  E-mail
                </h3>

                <div className="mt-5 space-y-3">
                  <a
                    href={`mailto:${profile.contactEmail}`}
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-4 transition-all hover:-translate-y-0.5 hover:border-neon-cyan/50 hover:bg-white/10"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-violet/20 text-neon-cyan">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-widest text-slate-500">
                        Contato geral
                      </span>
                      <span className="block truncate font-semibold text-white transition-colors group-hover:text-neon-cyan">
                        {profile.contactEmail}
                      </span>
                    </span>
                  </a>

                  <a
                    href={`mailto:${profile.bookingEmail}`}
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-4 transition-all hover:-translate-y-0.5 hover:border-neon-violet/50 hover:bg-white/10"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-neon-violet/20 to-fuchsia-500/20 text-neon-violet">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-widest text-slate-500">
                        Negócios & contratação
                      </span>
                      <span className="block truncate font-semibold text-white transition-colors group-hover:text-neon-violet">
                        {profile.bookingEmail}
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Localização */}
            <Reveal delay={0.1}>
              <div className="panel flex items-center gap-4 p-6 sm:p-8">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-neon-cyan">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-slate-500">
                    Localização
                  </span>
                  <span className="block text-lg font-semibold text-white">
                    {profile.flag} {profile.basedIn}
                  </span>
                  <span className="block text-sm text-slate-400">
                    {profile.region} · disponível para eventos online e presenciais
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Redes sociais */}
            <Reveal delay={0.15}>
              <div className="panel p-6 sm:p-8">
                <span className="eyebrow">
                  <span className="h-px w-8 bg-neon-cyan/60" />
                  Onde me achar
                </span>
                <h3 className="mt-4 font-display text-xl font-bold uppercase text-white">
                  Redes sociais
                </h3>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {profile.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-neon-cyan/50 hover:bg-white/10"
                    >
                      <BrandIcon
                        name={s.icon}
                        className="h-5 w-5 shrink-0 text-slate-300 transition-colors group-hover:text-neon-cyan"
                      />
                      <span className="min-w-0 text-left">
                        <span className="block text-sm font-semibold text-white">
                          {s.name}
                        </span>
                        <span className="block truncate text-xs text-slate-500">
                          {s.handle}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Disponibilidade / tempo de resposta */}
            <Reveal delay={0.2}>
              <div className="panel relative overflow-hidden p-6 sm:p-8">
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-neon-cyan/15 blur-[80px]" />
                <div className="relative flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-amber-400">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-base font-bold uppercase text-white">
                      Tempo de resposta
                    </h4>
                    <p className="mt-2 text-sm text-slate-400">
                      Respondo e-mails em até{' '}
                      <span className="font-semibold text-neon-cyan">48 horas</span>{' '}
                      úteis. Em períodos de bootcamp ou campeonato o retorno pode
                      levar um pouco mais — nesses casos, o Discord é o canal mais
                      rápido.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

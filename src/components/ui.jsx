import { motion } from 'framer-motion'

// ---- Animação de revelação ao rolar -------------------------------------
export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ---- Cabeçalho de seção --------------------------------------------------
export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const center = align === 'center'
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-8 bg-neon-cyan/60" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-bold uppercase sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base text-slate-400 ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

// ---- Card de estatística -------------------------------------------------
export function StatCard({ value, label }) {
  return (
    <div className="panel px-5 py-6 text-center">
      <div className="font-display text-3xl font-extrabold shimmer-text sm:text-4xl">
        {value}
      </div>
      <div className="mt-2 text-xs font-medium uppercase tracking-widest text-slate-400">
        {label}
      </div>
    </div>
  )
}

// ---- Divisor com brilho --------------------------------------------------
export function GlowDivider({ className = '' }) {
  return (
    <div
      className={`h-px w-full bg-gradient-to-r from-transparent via-neon-violet/50 to-transparent ${className}`}
    />
  )
}

// ---- Badge de tier (S/A/B) ----------------------------------------------
export function TierBadge({ tier }) {
  const colors = {
    S: 'from-amber-400 to-orange-500 text-ink-950',
    A: 'from-neon-cyan to-neon-blue text-ink-950',
    B: 'from-neon-violet to-fuchsia-500 text-white',
  }
  return (
    <span
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br font-display text-sm font-black shadow-lg ${
        colors[tier] || colors.B
      }`}
    >
      {tier}
    </span>
  )
}

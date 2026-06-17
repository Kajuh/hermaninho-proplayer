import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import BrandIcon from './BrandIcons'

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-ink-900/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        {/* Marca */}
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="ring-conic flex h-9 w-9 items-center justify-center rounded-lg bg-ink-800 font-display text-lg font-black text-gradient">
              H
            </span>
            <span className="font-display text-lg font-extrabold tracking-widest text-white">
              HERMA<span className="text-gradient">NINHO</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm text-slate-400">{profile.bioShort}</p>
          <div className="mt-5 flex gap-3">
            {profile.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-neon-cyan/50 hover:text-neon-cyan"
              >
                <BrandIcon name={s.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Navegação */}
        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
            Navegação
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            {[
              { to: '/', label: 'Início' },
              { to: '/sobre', label: 'Sobre' },
              { to: '/jogos', label: 'Jogos favoritos' },
              { to: '/conquistas', label: 'Conquistas' },
              { to: '/contato', label: 'Contato' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-neon-cyan">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
            Contato
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>
              <span className="block text-xs uppercase tracking-widest text-slate-500">
                Geral
              </span>
              <a href={`mailto:${profile.contactEmail}`} className="hover:text-neon-cyan">
                {profile.contactEmail}
              </a>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-widest text-slate-500">
                Negócios
              </span>
              <a href={`mailto:${profile.bookingEmail}`} className="hover:text-neon-cyan">
                {profile.bookingEmail}
              </a>
            </li>
            <li className="pt-1 text-slate-500">
              {profile.flag} {profile.basedIn}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:px-8">
          <p>
            © {2026} {profile.nick} · {profile.org}. Todos os direitos reservados.
          </p>
          <p>
            Feito com <span className="text-neon-magenta">♥</span> para a comunidade gamer.
          </p>
        </div>
      </div>
    </footer>
  )
}

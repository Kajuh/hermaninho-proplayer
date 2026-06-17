import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Gamepad2 } from 'lucide-react'
import SmartImage from './SmartImage'

// Card de jogo reutilizado na Home e na página de Jogos.
export default function GameCard({ game }) {
  return (
    <Link
      to={`/jogos/${game.slug}`}
      className="panel group relative flex flex-col overflow-hidden"
      style={{ ['--accent']: game.accent }}
    >
      {/* Arte */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <SmartImage
          src={game.poster}
          alt={game.name}
          accent={game.accent}
          className="h-full w-full"
          imgClassName="transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
        {/* brilho de cor do jogo */}
        <div
          className="absolute inset-x-0 -bottom-10 h-32 opacity-50 blur-2xl transition-opacity group-hover:opacity-80"
          style={{ background: game.accentSoft }}
        />
        <span className="absolute left-4 top-4 chip border-white/15 bg-ink-950/60 backdrop-blur">
          <Gamepad2 className="h-3.5 w-3.5" style={{ color: game.accent }} />
          {game.genre}
        </span>
      </div>

      {/* Conteúdo */}
      <div className="relative flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold uppercase text-white">{game.name}</h3>
            <p className="mt-0.5 text-xs uppercase tracking-widest text-slate-500">
              {game.studio}
            </p>
          </div>
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 text-white transition-all group-hover:border-white/30"
            style={{ background: game.accentSoft }}
          >
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-slate-400">{game.tagline}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/5 pt-4">
          <span
            className="chip font-semibold"
            style={{ color: game.accent, borderColor: `${game.accent}55` }}
          >
            {game.role}
          </span>
          <span className="chip">
            <Clock className="h-3 w-3" /> {game.hoursPlayed}
          </span>
        </div>

        <div className="mt-3 text-xs text-slate-500">
          Rank atual ·{' '}
          <span className="font-semibold text-slate-300">{game.rank}</span>
        </div>
      </div>
    </Link>
  )
}

import { Link } from 'react-router-dom'
import { Home, Ghost } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 text-center sm:px-8">
      <Ghost className="h-16 w-16 text-neon-violet" />
      <h1 className="mt-6 font-display text-7xl font-black text-gradient">404</h1>
      <p className="mt-4 text-xl text-white">GG — essa página não existe.</p>
      <p className="mt-2 text-slate-400">
        Parece que você se perdeu no mapa. Volta pra base e tenta de novo.
      </p>
      <Link to="/" className="btn-primary mt-8">
        <Home className="h-4 w-4" /> Voltar ao início
      </Link>
    </div>
  )
}

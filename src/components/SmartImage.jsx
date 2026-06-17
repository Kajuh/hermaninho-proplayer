import { useState } from 'react'

// Imagem com fallback gracioso: se a CDN falhar, mostra um gradiente neon
// no lugar (mantém o layout intacto). Usada para todas as artes de jogos.
export default function SmartImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  accent = '#a855f7',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-ink-800 ${className}`}>
      {failed ? (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${accent}40, transparent 60%), linear-gradient(135deg, #0d1019, #04050a)`,
          }}
        >
          <span className="font-display text-sm uppercase tracking-[0.3em] text-white/40">
            {alt || 'AURORA'}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Reseta o scroll para o topo a cada troca de rota.
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

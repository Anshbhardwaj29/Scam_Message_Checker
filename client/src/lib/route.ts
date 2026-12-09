import { useEffect, useState } from 'react'

export type Route = 'home' | 'check' | 'digital-arrest' | 'help' | 'helplines' | 'library' | 'quiz' | 'about'

export const NAV: { id: Route; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'check', label: 'Check a message', icon: 'scan' },
  { id: 'digital-arrest', label: 'Digital Arrest', icon: 'siren' },
  { id: 'help', label: 'Get help', icon: 'lifebuoy' },
  { id: 'helplines', label: 'Helplines', icon: 'phone' },
  { id: 'library', label: 'Scam library', icon: 'book' },
  { id: 'quiz', label: 'Quiz', icon: 'quiz' },
  { id: 'about', label: 'About', icon: 'info' },
]
function read(): Route {
  const id = window.location.hash.replace(/^#\/?/, '')
  return NAV.some((n) => n.id === id) ? (id as Route) : 'home'
}

/** Tiny hash router: #/check, #/helplines ... works with back button and shareable links. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(read)
  useEffect(() => {
    const onChange = () => {
      setRoute(read())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const href = (r: Route) => `#/${r}`

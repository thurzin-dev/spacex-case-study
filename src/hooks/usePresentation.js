import { useEffect, useState, useCallback } from 'react'

// Retorna o id da seção atualmente mais visível na viewport.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

function nearestIndex(ids) {
  let best = 0
  let bestDist = Infinity
  ids.forEach((id, i) => {
    const el = document.getElementById(id)
    if (!el) return
    const d = Math.abs(el.getBoundingClientRect().top)
    if (d < bestDist) {
      bestDist = d
      best = i
    }
  })
  return best
}

function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Navegação por teclado tipo slides: ↓/→ próxima, ↑/← anterior.
// Chama onNavigate() na primeira vez (para esconder a dica).
export function useKeyboardNav(ids, onNavigate) {
  useEffect(() => {
    const handler = (e) => {
      const tag = (e.target && e.target.tagName) || ''
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return
      const isNext = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)
      const isPrev = ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)
      if (!isNext && !isPrev) return
      e.preventDefault()
      const cur = nearestIndex(ids)
      const target = isNext ? Math.min(cur + 1, ids.length - 1) : Math.max(cur - 1, 0)
      scrollToId(ids[target])
      if (onNavigate) onNavigate()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [ids, onNavigate])

  return useCallback((id) => scrollToId(id), [])
}

// Progresso de rolagem global (0 → 1).
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let raf
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0)
      raf = null
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return progress
}

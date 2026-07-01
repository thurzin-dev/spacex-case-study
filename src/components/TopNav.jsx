import { NAV_LINKS } from '../data'

// Nav fixa em vidro: wordmark "SpaceX" à esquerda, âncoras à direita.
// O link ativo brilha.
export default function TopNav({ activeId }) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50">
      <div className="glass-strong mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="font-display text-xl font-800 font-bold tracking-widest text-ink"
          style={{ color: '#EDF1FB', textShadow: '0 0 20px rgba(79,156,249,0.6)' }}
        >
          Space<span style={{ color: '#4F9CF9' }}>X</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors"
                  style={{
                    color: active ? '#22D3EE' : '#9DA9C6',
                    textShadow: active ? '0 0 16px rgba(34,211,238,0.8)' : 'none',
                  }}
                >
                  {link.label}
                  {active && (
                    <span
                      className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full"
                      style={{ background: '#22D3EE', boxShadow: '0 0 10px #22D3EE' }}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

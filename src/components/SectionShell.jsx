// Contêiner de seção: ocupa a tela toda (slide), com snap e espaçamento padrão.
export default function SectionShell({ id, children, className = '', full = true, maxWidth = 'max-w-7xl' }) {
  return (
    <section
      id={id}
      className={`snap-section relative w-full ${
        full ? 'min-h-screen' : ''
      } flex flex-col justify-center px-5 sm:px-8 lg:px-16 py-24 ${className}`}
    >
      <div className={`relative z-10 mx-auto w-full ${maxWidth}`}>{children}</div>
    </section>
  )
}

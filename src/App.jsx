import { Suspense, lazy, useCallback, useState } from 'react'
import Background from './components/Background'
import CustomCursor from './components/CustomCursor'
import TopNav from './components/TopNav'
import ScrollRocket from './components/ScrollRocket'
import PresentationHint from './components/PresentationHint'
import { SECTION_ORDER } from './data'
import { useActiveSection, useKeyboardNav, useScrollProgress } from './hooks/usePresentation'

import Hero from './sections/Hero'
import Empresa from './sections/Empresa'
import ModeloNegocio from './sections/ModeloNegocio'
import Receita from './sections/Receita'
import Rentabilidade from './sections/Rentabilidade'
import Lancamentos from './sections/Lancamentos'
import IPO from './sections/IPO'
import Analise from './sections/Analise'
import Conclusao from './sections/Conclusao'
import Footer from './sections/Footer'

// A seção 3D (three.js) é dividida em chunk próprio e carregada de forma assíncrona.
const Starlink = lazy(() => import('./sections/Starlink'))

function StarlinkFallback() {
  return (
    <section
      id="starlink"
      className="snap-section relative flex min-h-screen w-full items-center justify-center"
    >
      <div
        className="h-56 w-56 animate-pulse-glow rounded-full"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, #4f9cf9, #0a2a5e 55%, #05070f 100%)',
          boxShadow: '0 0 80px rgba(79,156,249,0.5)',
        }}
      />
    </section>
  )
}

export default function App() {
  const [navUsed, setNavUsed] = useState(false)
  const activeId = useActiveSection(SECTION_ORDER)
  const progress = useScrollProgress()
  const onNavigate = useCallback(() => setNavUsed(true), [])
  useKeyboardNav(SECTION_ORDER, onNavigate)

  return (
    <>
      <Background />
      <CustomCursor />
      <TopNav activeId={activeId} />
      <ScrollRocket progress={progress} />
      <PresentationHint hidden={navUsed} />

      <main className="relative z-10">
        <Hero />
        <Empresa />
        <ModeloNegocio />
        <Suspense fallback={<StarlinkFallback />}>
          <Starlink />
        </Suspense>
        <Receita />
        <Rentabilidade />
        <Lancamentos />
        <IPO />
        <Analise />
        <Conclusao />
        <Footer />
      </main>
    </>
  )
}

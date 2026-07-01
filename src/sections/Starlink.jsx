import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Stars, useTexture } from '@react-three/drei'
import * as THREE from 'three'

import SectionTitle from '../components/SectionTitle'
import { useIsMobile } from '../hooks/useIsMobile'
import { STARLINK } from '../data'

// =============================================================
// SEÇÃO 4 — CONSTELAÇÃO STARLINK (GLOBO 3D INTERATIVO)
// Terra realista + ~300 satélites ciano + atmosfera fresnel +
// coverage beams + grade lat/long. Lazy-load do Canvas, fallback
// CSS 3D quando não há WebGL. Fundo estelar é global (Canvas alpha).
// =============================================================

const EARTH_RADIUS = 1
const CYAN = '#22D3EE'
const BLUE = '#4F9CF9'

// ---------- Detecção de suporte a WebGL ----------
function detectWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

// =============================================================
// TERRA — esfera com textura day (map), nuvens numa esfera maior
// e emissive (luzes noturnas). Auto-gira lentamente.
// =============================================================
function Earth() {
  const earthRef = useRef()
  const cloudsRef = useRef()
  const BASE = import.meta.env.BASE_URL
  const [dayMap, cloudsMap, lightsMap] = useTexture([
    `${BASE}textures/earth_day.jpg`,
    `${BASE}textures/earth_clouds.png`,
    `${BASE}textures/earth_lights.png`,
  ])

  useMemo(() => {
    ;[dayMap, cloudsMap, lightsMap].forEach((t) => {
      if (t) t.anisotropy = 4
    })
    if (dayMap) dayMap.colorSpace = THREE.SRGBColorSpace
    if (lightsMap) lightsMap.colorSpace = THREE.SRGBColorSpace
  }, [dayMap, cloudsMap, lightsMap])

  useFrame((_, delta) => {
    if (earthRef.current) earthRef.current.rotation.y += delta * 0.05
    if (cloudsRef.current) cloudsRef.current.rotation.y += delta * 0.07
  })

  return (
    <group>
      {/* Superfície */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
        <meshStandardMaterial
          map={dayMap}
          emissiveMap={lightsMap}
          emissive={new THREE.Color('#ffd9a0')}
          emissiveIntensity={0.65}
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>

      {/* Nuvens — esfera levemente maior, transparente */}
      <mesh ref={cloudsRef} scale={1.01}>
        <sphereGeometry args={[EARTH_RADIUS, 48, 48]} />
        <meshStandardMaterial
          map={cloudsMap}
          transparent
          opacity={0.42}
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </mesh>

      {/* Grade lat/long sutil */}
      <LatLongGrid />
    </group>
  )
}

// ---------- Grade lat/long (wireframe leve) ----------
function LatLongGrid() {
  return (
    <mesh scale={1.004}>
      <sphereGeometry args={[EARTH_RADIUS, 24, 16]} />
      <meshBasicMaterial
        color={BLUE}
        wireframe
        transparent
        opacity={0.08}
        depthWrite={false}
      />
    </mesh>
  )
}

// =============================================================
// ATMOSFERA — rim glow fresnel (esfera maior, BackSide, aditivo)
// =============================================================
const atmosphereMaterial = () => {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(BLUE) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying vec3 vNormal;
      void main() {
        float intensity = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
        gl_FragColor = vec4(uColor, 1.0) * intensity;
      }
    `,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  })
  return mat
}

function Atmosphere() {
  const material = useMemo(() => atmosphereMaterial(), [])
  return (
    <mesh scale={1.18} material={material}>
      <sphereGeometry args={[EARTH_RADIUS, 48, 48]} />
    </mesh>
  )
}

// =============================================================
// SATÉLITES — ~300 (mobile ~120) em 6 anéis/shells orbitais.
// Cada anel = 1 group com raio/inclinação próprios e velocidade
// de rotação diferente. Pontos ciano brilhantes que cintilam.
// =============================================================
function SatelliteRing({ count, radius, inclination, speed, phase, twinkleSeed }) {
  const groupRef = useRef()
  const matRef = useRef()

  const positions = useMemo(() => {
    const arr = []
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + phase
      // pequena variação vertical p/ dar espessura ao shell
      const jitter = (Math.sin(i * 12.9898) * 43758.5453) % 1
      const y = (jitter - 0.5) * 0.06
      arr.push([Math.cos(a) * radius, y, Math.sin(a) * radius])
    }
    return arr
  }, [count, radius, phase])

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * speed
    if (matRef.current) {
      const t = state.clock.elapsedTime
      matRef.current.opacity =
        0.7 + 0.3 * Math.sin(t * 2.4 + twinkleSeed)
    }
  })

  return (
    <group ref={groupRef} rotation={[inclination, 0, inclination * 0.5]}>
      {positions.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.012, 6, 6]} />
          <meshBasicMaterial
            ref={i === 0 ? matRef : undefined}
            color={CYAN}
            transparent
            opacity={0.9}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function SatelliteRings({ mobile }) {
  const total = mobile ? 120 : 300
  const rings = 6
  const per = Math.round(total / rings)

  const config = useMemo(
    () =>
      Array.from({ length: rings }, (_, i) => ({
        count: per,
        radius: 1.22 + i * 0.05,
        inclination: (i - rings / 2) * 0.42,
        speed: 0.12 + i * 0.035,
        phase: i * 1.1,
        twinkleSeed: i * 2.3,
      })),
    [per]
  )

  return (
    <group>
      {config.map((c, i) => (
        <SatelliteRing key={i} {...c} />
      ))}
    </group>
  )
}

// =============================================================
// COVERAGE BEAMS — cones translúcidos de alguns satélites até a
// superfície (feixes de cobertura).
// =============================================================
function CoverageBeams() {
  const groupRef = useRef()

  const beams = useMemo(() => {
    const list = []
    const n = 5
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.4
      const lat = (Math.sin(i * 3.3) * 0.6)
      const r = 1.24
      const x = Math.cos(a) * Math.cos(lat) * r
      const z = Math.sin(a) * Math.cos(lat) * r
      const y = Math.sin(lat) * r
      list.push([x, y, z])
    }
    return list
  }, [])

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.03
  })

  return (
    <group ref={groupRef}>
      {beams.map((pos, i) => {
        const from = new THREE.Vector3(...pos)
        const dir = from.clone().normalize()
        const height = from.length() - EARTH_RADIUS
        const mid = dir.clone().multiplyScalar(EARTH_RADIUS + height / 2)
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir
        )
        return (
          <mesh
            key={i}
            position={mid.toArray()}
            quaternion={quat}
          >
            <coneGeometry args={[0.09, height, 16, 1, true]} />
            <meshBasicMaterial
              color={CYAN}
              transparent
              opacity={0.14}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )
      })}
    </group>
  )
}

// ---------- Ajuste de intensidade por resize dentro do Canvas ----------
function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.45} color="#c9d8ff" />
      <directionalLight position={[5, 3, 5]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-4, -2, -3]} intensity={0.6} color={BLUE} />
    </>
  )
}

// ---------- Conteúdo 3D completo ----------
function GlobeScene({ mobile }) {
  return (
    <>
      <SceneLights />
      <Stars
        radius={80}
        depth={40}
        count={mobile ? 1200 : 2600}
        factor={3}
        saturation={0}
        fade
        speed={0.4}
      />
      <Suspense fallback={null}>
        <Earth />
      </Suspense>
      <Atmosphere />
      <SatelliteRings mobile={mobile} />
      <CoverageBeams />
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        enablePan={false}
        rotateSpeed={0.45}
        minDistance={2.2}
        maxDistance={4.6}
        autoRotate={false}
      />
    </>
  )
}

// =============================================================
// FALLBACK CSS 3D — globo girando (gradiente + grade + dots)
// quando não há WebGL. Nunca quebra a página.
// =============================================================
function CSSGlobeFallback() {
  const dots = useMemo(
    () => Array.from({ length: 14 }, (_, i) => i),
    []
  )
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Globo */}
      <div
        className="relative rounded-full animate-float"
        style={{
          width: 'min(62vw, 340px)',
          height: 'min(62vw, 340px)',
          background:
            'radial-gradient(circle at 34% 30%, #4F9CF9 0%, #1E4B8F 42%, #05070F 100%)',
          boxShadow:
            '0 0 60px rgba(79,156,249,0.45), inset -18px -14px 60px rgba(0,0,0,0.65)',
        }}
      >
        {/* Grade rotativa */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent 0 26px, rgba(34,211,238,0.14) 26px 27px), repeating-linear-gradient(90deg, transparent 0 26px, rgba(34,211,238,0.14) 26px 27px)',
            maskImage: 'radial-gradient(circle, #000 60%, transparent 72%)',
            WebkitMaskImage:
              'radial-gradient(circle, #000 60%, transparent 72%)',
            animation: 'spin 26s linear infinite',
          }}
        />
        {/* Brilho de atmosfera */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            inset: '-14px',
            boxShadow: '0 0 50px 8px rgba(79,156,249,0.35)',
          }}
        />
      </div>

      {/* Satélites orbitando */}
      {dots.map((i) => {
        const dur = 8 + (i % 5) * 2.5
        const size = 340
        return (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 'min(62vw, 340px)',
              height: 'min(62vw, 340px)',
              transform: `rotate(${(i / dots.length) * 360}deg)`,
              animation: `spin ${dur}s linear infinite`,
            }}
          >
            <span
              className="absolute rounded-full"
              style={{
                top: '-4px',
                left: '50%',
                width: 6,
                height: 6,
                marginLeft: -3,
                background: CYAN,
                boxShadow: `0 0 8px 2px ${CYAN}`,
              }}
            />
          </div>
        )
      })}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

// ---------- Placeholder de carregamento ----------
function GlobePlaceholder({ label = 'Carregando globo…' }) {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full gap-5">
      <div
        className="rounded-full animate-pulse-glow"
        style={{
          width: 'min(52vw, 260px)',
          height: 'min(52vw, 260px)',
          background:
            'radial-gradient(circle at 36% 32%, #4F9CF9 0%, #1E4B8F 45%, #05070F 100%)',
          boxShadow: '0 0 50px rgba(79,156,249,0.4)',
        }}
      />
      <span className="text-muted text-sm tracking-wide">{label}</span>
    </div>
  )
}

// =============================================================
// HUD — chips de vidro flutuantes sobre o Canvas
// =============================================================
const HUD_POSITIONS = [
  'top-6 left-4 sm:left-8',
  'top-10 right-4 sm:right-10',
  'bottom-24 left-4 sm:left-10',
  'bottom-16 right-4 sm:right-8',
]

function HUD() {
  return (
    <>
      {STARLINK.hud.map((text, i) => (
        <motion.div
          key={i}
          className={`absolute z-20 ${HUD_POSITIONS[i]} pointer-events-none`}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
        >
          <motion.div
            className="glass glow-pop rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 border border-white/10"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4 + i * 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ boxShadow: '0 0 24px rgba(34,211,238,0.18)' }}
          >
            <span className="font-display text-sm sm:text-base text-ink text-glow-cyan whitespace-nowrap">
              {text}
            </span>
          </motion.div>
        </motion.div>
      ))}
    </>
  )
}

// =============================================================
// COMPONENTE PRINCIPAL
// =============================================================
export default function Starlink() {
  const sectionRef = useRef(null)
  const mobile = useIsMobile()
  const [active, setActive] = useState(false)
  const [hasWebGL, setHasWebGL] = useState(true)

  useEffect(() => {
    setHasWebGL(detectWebGL())
  }, [])

  // Lazy-load: só monta o Canvas quando a seção entra/aproxima da viewport.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setActive(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(true)
            io.disconnect()
          }
        })
      },
      { rootMargin: '200px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      id="starlink"
      ref={sectionRef}
      className="snap-section relative min-h-screen w-full flex flex-col justify-center px-5 sm:px-8 lg:px-16 py-24 overflow-hidden"
    >
      <SectionTitle kicker="INFRAESTRUTURA ORBITAL" align="center">
        {STARLINK.title}
      </SectionTitle>

      {/* Palco do globo */}
      <div className="relative mx-auto mt-6 w-full max-w-5xl">
        <div className="relative w-full h-[62vh] min-h-[420px] sm:h-[70vh]">
          {/* HUD sobre o Canvas */}
          <HUD />

          {/* Camada 3D / fallback / placeholder */}
          <div className="absolute inset-0 z-10">
            {!hasWebGL ? (
              <CSSGlobeFallback />
            ) : active ? (
              <Canvas
                dpr={[1, 1.75]}
                gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
                camera={{ position: [0, 0, 3.2], fov: 45 }}
                style={{ background: 'transparent' }}
              >
                <Suspense fallback={null}>
                  <GlobeScene mobile={mobile} />
                </Suspense>
              </Canvas>
            ) : (
              <GlobePlaceholder />
            )}
          </div>
        </div>

        {/* Texto auxiliar */}
        <motion.p
          className="relative z-20 mt-4 text-center text-muted text-sm sm:text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {STARLINK.helper}
        </motion.p>
      </div>
    </section>
  )
}

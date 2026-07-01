import { useState, useRef, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import SectionShell from "../components/SectionShell";
import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";
import GlassCard from "../components/GlassCard";
import CountUp from "../components/CountUp";
import { IPO } from "../data";

// Cores por card (âmbar de estreia, ciano de captação, azul de ranking, violeta de controle)
const CARD_GLOWS = ["#FB923C", "#22D3EE", "#4F9CF9", "#A78BFA"];

// ---------------------------------------------------------------
// TICKER TAPE — marquee infinito via motion.div (x: 0 -> -50%)
// ---------------------------------------------------------------
function TickerTape() {
  // repetimos a frase várias vezes para preencher a fita e permitir loop contínuo
  const items = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);
  return (
    <div className="relative w-full overflow-hidden rounded-full border border-white/10 bg-[#0A0E1A]/70 glass py-2.5 sm:py-3">
      {/* fades laterais para suavizar entrada/saída da fita */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
        style={{ background: "linear-gradient(90deg, #05070F 0%, transparent 100%)" }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
        style={{ background: "linear-gradient(270deg, #05070F 0%, transparent 100%)" }}
      />
      <motion.div
        className="flex w-max whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 26, ease: "linear", repeat: Infinity }}
      >
        {/* duas cópias idênticas para o loop de -50% ser perfeito */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {items.map((i) => (
              <span
                key={i}
                className="flex items-center gap-3 px-5 font-display text-xs sm:text-sm tracking-wide text-ink"
              >
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ background: "#34D399", boxShadow: "0 0 8px #34D399" }}
                />
                <span>{IPO.ticker}</span>
                <span className="text-[#34D399] text-glow-cyan">▲</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------
// MINI GRÁFICO DE LINHA — desenha o caminho do preço com pathLength
// pricePath: [135, 150, 225.64, 153]
// ---------------------------------------------------------------
function PriceChart() {
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef, { once: true, margin: "-80px" });

  const path = IPO.pricePath; // [135, 150, 225.64, 153]
  const labels = ["Preço IPO", "Abertura", "Pico", "Fechamento"];

  // Geometria do SVG (viewBox 400x220)
  const W = 400;
  const H = 220;
  const padL = 44;
  const padR = 20;
  const padT = 24;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const minV = 120;
  const maxV = 240;
  const scaleX = (i) => padL + (i / (path.length - 1)) * plotW;
  const scaleY = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;

  const points = path.map((v, i) => ({
    x: scaleX(i),
    y: scaleY(v),
    v,
    label: labels[i],
    isPeak: i === 2,
    isClose: i === 3,
  }));

  const linePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath =
    `M ${points[0].x} ${scaleY(minV)} ` +
    points.map((p) => `L ${p.x} ${p.y}`).join(" ") +
    ` L ${points[points.length - 1].x} ${scaleY(minV)} Z`;

  const gridValues = [140, 180, 220];

  return (
    <div ref={wrapRef} className="w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        role="img"
        aria-label="Trajetória do preço da ação SPCX: US$ 135, US$ 150, pico de US$ 225,64 e fechamento em US$ 153."
      >
        <defs>
          <linearGradient id="ipoLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4F9CF9" />
            <stop offset="55%" stopColor="#22D3EE" />
            <stop offset="72%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#FB923C" />
          </linearGradient>
          <linearGradient id="ipoAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
          <filter id="ipoGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Eixo sutil + grid */}
        {gridValues.map((gv) => (
          <g key={gv}>
            <line
              x1={padL}
              y1={scaleY(gv)}
              x2={W - padR}
              y2={scaleY(gv)}
              stroke="#9DA9C6"
              strokeOpacity="0.12"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <text
              x={padL - 8}
              y={scaleY(gv) + 3}
              textAnchor="end"
              fontSize="9"
              fill="#9DA9C6"
              fillOpacity="0.75"
              fontFamily="Inter, sans-serif"
            >
              {gv}
            </text>
          </g>
        ))}
        {/* eixo base */}
        <line
          x1={padL}
          y1={scaleY(minV)}
          x2={W - padR}
          y2={scaleY(minV)}
          stroke="#9DA9C6"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Área sob a curva (aparece após o traço) */}
        <motion.path
          d={areaPath}
          fill="url(#ipoAreaGrad)"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.9 }}
        />

        {/* Linha animada que DESENHA o caminho */}
        <motion.polyline
          points={linePoints}
          fill="none"
          stroke="url(#ipoLineGrad)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#ipoGlow)"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 2.1, ease: "easeInOut" }}
        />

        {/* Pontos + destaques */}
        {points.map((p, i) => {
          const color = p.isPeak ? "#34D399" : p.isClose ? "#FB923C" : "#22D3EE";
          const appear = 0.5 + (i / (path.length - 1)) * 1.9;
          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: appear }}
              style={{ transformOrigin: `${p.x}px ${p.y}px` }}
            >
              {(p.isPeak || p.isClose) && (
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r="8"
                  fill="none"
                  stroke={color}
                  strokeWidth="1.5"
                  initial={{ opacity: 0.7, scale: 0.6 }}
                  animate={inView ? { opacity: 0, scale: 2.1 } : {}}
                  transition={{
                    duration: 1.6,
                    delay: appear,
                    repeat: Infinity,
                    repeatDelay: 0.4,
                    ease: "easeOut",
                  }}
                  style={{ transformOrigin: `${p.x}px ${p.y}px` }}
                />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={p.isPeak ? 5 : 3.6}
                fill="#05070F"
                stroke={color}
                strokeWidth="2"
              />
              {/* rótulo do valor */}
              <text
                x={p.x}
                y={p.isPeak ? p.y - 14 : p.y + (i === 0 ? 20 : p.isClose ? 20 : -12)}
                textAnchor={i === 0 ? "start" : i === path.length - 1 ? "end" : "middle"}
                fontSize={p.isPeak ? 12 : 10}
                fontWeight={p.isPeak ? 700 : 500}
                fill={p.isPeak ? "#34D399" : p.isClose ? "#FB923C" : "#EDF1FB"}
                fontFamily="Orbitron, sans-serif"
              >
                {p.isPeak
                  ? "225,64"
                  : `${p.v.toLocaleString("pt-BR", {
                      minimumFractionDigits: 0,
                    })}`}
              </text>
              {/* rótulo da fase */}
              <text
                x={p.x}
                y={H - padB + 16}
                textAnchor="middle"
                fontSize="8"
                fill="#9DA9C6"
                fillOpacity="0.85"
                fontFamily="Inter, sans-serif"
              >
                {p.label}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {/* legenda pop / recuo */}
      <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] text-muted">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: "#34D399" }} />
          Pico do &ldquo;pop&rdquo;: <span className="font-display text-[#34D399]">US$ 225,64</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: "#FB923C" }} />
          Recuo no fechamento: <span className="font-display text-[#FB923C]">US$ 153</span>
        </span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------
// CARD FLIP 3D — frente/verso, gira no hover (desktop) ou clique
// ---------------------------------------------------------------
function FlipCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="group h-full w-full [perspective:1600px]"
      onClick={() => setFlipped((f) => !f)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
      style={{ cursor: "pointer" }}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d", minHeight: 220 }}
      >
        {/* FRENTE */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/10 glass-strong p-6 sm:p-7"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            boxShadow: "0 0 40px rgba(248,113,113,0.10), inset 0 0 0 1px rgba(255,255,255,0.03)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-[11px] uppercase tracking-[0.2em] text-[#F87171]">
              {IPO.flip.title}
            </span>
            <span className="text-lg text-muted opacity-60">↻</span>
          </div>
          <div>
            <div
              className="font-display text-2xl sm:text-3xl leading-tight text-ink text-glow"
              style={{ textShadow: "0 0 22px rgba(248,113,113,0.35)" }}
            >
              {IPO.flip.front}
            </div>
            <p className="mt-3 text-xs text-muted">
              Passe o cursor ou toque para ver o outro lado.
            </p>
          </div>
        </div>

        {/* VERSO */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/10 glass-strong p-6 sm:p-7"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            boxShadow: "0 0 44px rgba(79,156,249,0.16), inset 0 0 0 1px rgba(255,255,255,0.03)",
          }}
        >
          <span className="font-display text-[11px] uppercase tracking-[0.2em] text-[#4F9CF9]">
            {IPO.flip.title}
          </span>
          <p className="text-sm sm:text-[15px] leading-relaxed text-ink">
            {IPO.flip.back}
          </p>
          <span className="font-display text-[10px] uppercase tracking-[0.2em] text-muted">
            O mercado precifica o futuro
          </span>
        </div>
      </motion.div>
    </div>
  );
}

// ===============================================================
// SEÇÃO 8 — IPO & VALUATION
// ===============================================================
export default function IPOSection() {
  return (
    <SectionShell id="ipo" full={true} maxWidth="max-w-7xl" className="">
      <SectionTitle kicker="IPO & VALUATION" align="center">
        {IPO.title}
      </SectionTitle>

      {/* TICKER TAPE */}
      <Reveal delay={0.05} y={20} as="div" className="mx-auto mt-6 w-full max-w-5xl">
        <TickerTape />
      </Reveal>

      {/* GRID PRINCIPAL: valor + gráfico */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5 lg:items-stretch">
        {/* Valor de mercado */}
        <Reveal delay={0.1} y={28} as="div" className="lg:col-span-2">
          <GlassCard glowColor="#22D3EE" tilt className="flex h-full flex-col justify-center p-7 sm:p-8">
            <span className="font-display text-[11px] uppercase tracking-[0.24em] text-[#22D3EE]">
              Nasdaq · SPCX
            </span>
            <div
              className="mt-3 font-display text-4xl sm:text-5xl xl:text-6xl leading-none text-ink text-glow-cyan"
              style={{ textShadow: "0 0 30px rgba(34,211,238,0.35)" }}
            >
              <CountUp value={1.77} decimals={2} prefix="US$ " suffix=" tri" />
            </div>
            <p className="mt-3 text-sm sm:text-base text-muted">{IPO.bigLabel}</p>
            <div className="mt-5 h-px w-full bg-gradient-to-r from-[#22D3EE]/40 via-white/10 to-transparent" />
            <p className="mt-4 text-xs text-muted">
              Estreia com salto de{" "}
              <span className="font-display text-[#34D399]">+11%</span> sobre o preço de oferta.
            </p>
          </GlassCard>
        </Reveal>

        {/* Gráfico de preço */}
        <Reveal delay={0.18} y={28} as="div" className="lg:col-span-3">
          <GlassCard glowColor="#4F9CF9" tilt className="h-full p-6 sm:p-7">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-display text-sm sm:text-base text-ink">
                Trajetória do preço na estreia
              </h3>
              <span className="font-display text-[11px] tracking-wide text-muted">
                US$ / ação
              </span>
            </div>
            <PriceChart />
          </GlassCard>
        </Reveal>
      </div>

      {/* GRID DE FATOS + FLIP */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
        {/* 4 cards de fatos */}
        <div className="lg:col-span-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {IPO.cards.map((text, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08} y={24} as="div" className="h-full">
              <GlassCard glowColor={CARD_GLOWS[i]} tilt className="flex h-full items-center gap-4 p-5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm"
                  style={{
                    color: CARD_GLOWS[i],
                    border: `1px solid ${CARD_GLOWS[i]}55`,
                    background: `${CARD_GLOWS[i]}12`,
                    boxShadow: `0 0 16px ${CARD_GLOWS[i]}33`,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-sm sm:text-[15px] leading-snug text-ink">{text}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        {/* Flip card */}
        <Reveal delay={0.14} y={28} as="div" className="lg:col-span-1">
          <FlipCard />
        </Reveal>
      </div>
    </SectionShell>
  );
}

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionShell from "../components/SectionShell";
import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";
import GlassCard from "../components/GlassCard";
import { SWOT, BCG, PORTER, PESTEL, ANALISE_TITLE } from "../data";

// ---------------------------------------------------------------
// Utilitário: subtítulo (Orbitron menor) para cada bloco
// ---------------------------------------------------------------
function BlockTitle({ children, color = "#4F9CF9" }) {
  return (
    <Reveal y={20} className="mb-8 flex items-center gap-3">
      <span
        className="h-6 w-1 rounded-full"
        style={{ background: color, boxShadow: `0 0 14px ${color}` }}
      />
      <h3
        className="font-display text-lg sm:text-xl tracking-wide text-ink"
        style={{ textShadow: `0 0 18px ${color}55` }}
      >
        {children}
      </h3>
    </Reveal>
  );
}

// ===============================================================
// A) SWOT — grid 2x2 com flip/reveal
// ===============================================================
const SWOT_ICONS = {
  forcas: "M3 12l6 6 12-12", // check
  fraquezas: "M6 6l12 12M18 6L6 18", // x
  oportunidades: "M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z", // spark
  ameacas: "M12 3l9 16H3l9-16zM12 9v5M12 17v.5", // warning
};

function SwotQuadrant({ data, iconKey, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, rotateX: -35, y: 26 }}
      animate={inView ? { opacity: 1, rotateX: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
    >
      <GlassCard glowColor={data.color} tilt className="p-6 h-full">
        <div className="flex items-center gap-3 mb-5">
          <span
            className="grid place-items-center h-10 w-10 rounded-xl shrink-0"
            style={{
              background: `${data.color}1A`,
              border: `1px solid ${data.color}55`,
              boxShadow: `0 0 18px ${data.color}44`,
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke={data.color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={SWOT_ICONS[iconKey]} />
            </svg>
          </span>
          <h4
            className="font-display text-xl"
            style={{ color: data.color, textShadow: `0 0 16px ${data.color}66` }}
          >
            {data.title}
          </h4>
        </div>
        <ul className="space-y-3">
          {data.items.map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: delay + 0.15 + i * 0.08 }}
              className="flex items-start gap-2.5 text-sm text-muted leading-snug"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                style={{ background: data.color, boxShadow: `0 0 8px ${data.color}` }}
              />
              <span>{item}</span>
            </motion.li>
          ))}
        </ul>
      </GlassCard>
    </motion.div>
  );
}

function SwotBlock() {
  return (
    <div>
      <BlockTitle color="#34D399">SWOT (FOFA)</BlockTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <SwotQuadrant data={SWOT.forcas} iconKey="forcas" delay={0.0} />
        <SwotQuadrant data={SWOT.fraquezas} iconKey="fraquezas" delay={0.1} />
        <SwotQuadrant data={SWOT.oportunidades} iconKey="oportunidades" delay={0.2} />
        <SwotQuadrant data={SWOT.ameacas} iconKey="ameacas" delay={0.3} />
      </div>
    </div>
  );
}

// ===============================================================
// B) MATRIZ BCG — bolhas flutuantes interativas
// ===============================================================
const BCG_BUBBLES = [
  {
    key: "estrela",
    data: BCG.quadrants.estrela,
    color: "#34D399",
    pos: "top-[8%] left-[10%] sm:top-[12%] sm:left-[14%]",
    symbol: "★",
    faded: false,
  },
  {
    key: "interrogacao",
    data: BCG.quadrants.interrogacao,
    color: "#A78BFA",
    pos: "top-[8%] right-[10%] sm:top-[12%] sm:right-[14%]",
    symbol: "?",
    faded: false,
  },
  {
    key: "vaca",
    data: BCG.quadrants.vaca,
    color: "#4F9CF9",
    pos: "bottom-[10%] left-[10%] sm:bottom-[14%] sm:left-[14%]",
    symbol: "$",
    faded: false,
  },
  {
    key: "abacaxi",
    data: BCG.quadrants.abacaxi,
    color: "#9DA9C6",
    pos: "bottom-[10%] right-[10%] sm:bottom-[14%] sm:right-[14%]",
    symbol: "×",
    faded: true,
  },
];

function BcgBubble({ bubble }) {
  const [hover, setHover] = useState(false);
  const { data, color, faded } = bubble;
  return (
    <div
      className={`absolute ${bubble.pos} z-10`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <motion.div
        className={`relative ${faded ? "animate-float" : "animate-float"}`}
        style={{ animationDelay: `${bubble.key.length * 0.3}s`, opacity: faded ? 0.5 : 1 }}
        whileHover={{ scale: 1.14 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      >
        <div
          className="grid place-items-center rounded-full backdrop-blur-md cursor-pointer w-[92px] h-[92px] sm:w-[120px] sm:h-[120px] text-center px-2"
          style={{
            background: `radial-gradient(circle at 35% 30%, ${color}44, ${color}12)`,
            border: `1.5px solid ${color}${faded ? "40" : "99"}`,
            boxShadow: faded
              ? "none"
              : `0 0 26px ${color}55, inset 0 0 22px ${color}22`,
          }}
        >
          <div>
            <div
              className="font-display leading-none text-2xl sm:text-3xl mb-1"
              style={{ color, textShadow: `0 0 14px ${color}` }}
            >
              {bubble.symbol}
            </div>
            <div className="font-display text-[10px] sm:text-xs text-ink leading-tight">
              {data.name}
            </div>
            {data.product && (
              <div className="text-[9px] sm:text-[10px] text-muted mt-0.5 leading-tight">
                {data.product}
              </div>
            )}
          </div>
        </div>

        {/* Nota revelada no hover */}
        <motion.div
          initial={false}
          animate={{ opacity: hover ? 1 : 0, y: hover ? 0 : 6 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute left-1/2 top-full mt-2 w-44 -translate-x-1/2 rounded-lg px-3 py-2 text-center text-[11px] leading-snug z-20"
          style={{
            background: "rgba(10,14,26,0.94)",
            border: `1px solid ${color}66`,
            boxShadow: `0 0 20px ${color}44`,
            color: "#EDF1FB",
          }}
        >
          {data.note}
        </motion.div>
      </motion.div>
    </div>
  );
}

function BcgBlock() {
  return (
    <div>
      <BlockTitle color="#A78BFA">Matriz BCG</BlockTitle>
      <Reveal y={24}>
        <GlassCard glowColor="#A78BFA" className="p-5 sm:p-8">
          <div className="relative flex">
            {/* Rótulo eixo Y */}
            <div className="flex items-center justify-center pr-2 sm:pr-4">
              <span className="font-display text-[10px] sm:text-xs tracking-widest text-muted [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                {BCG.axisY} →
              </span>
            </div>

            <div className="flex-1">
              {/* Área do quadrante */}
              <div className="relative w-full h-[380px] sm:h-[440px] rounded-2xl overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(79,156,249,0.05), rgba(167,139,250,0.05))",
                  border: "1px solid rgba(157,169,198,0.14)",
                }}
              >
                {/* Linhas de grade centrais */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#9DA9C6]/20" />
                <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-[#9DA9C6]/20" />

                {BCG_BUBBLES.map((b) => (
                  <BcgBubble key={b.key} bubble={b} />
                ))}
              </div>

              {/* Rótulo eixo X (participação maior à esquerda) */}
              <div className="mt-2 flex items-center justify-between font-display text-[10px] sm:text-xs tracking-widest text-muted">
                <span>← alta</span>
                <span className="text-center">{BCG.axisX}</span>
                <span>baixa</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted/80 text-center">
            Passe o cursor nas bolhas para ver a análise de cada negócio.
          </p>
        </GlassCard>
      </Reveal>
    </div>
  );
}

// ===============================================================
// C) 5 FORÇAS DE PORTER — cruz com setas SVG animando (pathLength)
// ===============================================================
const INTENSITY_COLOR = {
  "Média-Alta": "#FB923C",
  "Baixa-Média": "#22D3EE",
  Baixo: "#34D399",
  Médio: "#4F9CF9",
  Baixa: "#34D399",
};

function IntensityBadge({ intensity }) {
  const c = INTENSITY_COLOR[intensity] || "#4F9CF9";
  return (
    <span
      className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-display tracking-wide"
      style={{
        color: c,
        background: `${c}18`,
        border: `1px solid ${c}66`,
        boxShadow: `0 0 12px ${c}33`,
      }}
    >
      {intensity}
    </span>
  );
}

function PorterBox({ force, positionClass }) {
  return (
    <div className={positionClass}>
      <GlassCard glowColor={INTENSITY_COLOR[force.intensity] || "#4F9CF9"} className="p-4 h-full">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <h5 className="font-display text-sm text-ink">{force.name}</h5>
          <IntensityBadge intensity={force.intensity} />
        </div>
        <p className="text-xs text-muted leading-snug">{force.note}</p>
      </GlassCard>
    </div>
  );
}

function PorterBlock() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const byName = (n) => PORTER.forces.find((f) => f.name === n);
  const entrantes = byName("Novos entrantes");
  const substitutos = byName("Substitutos");
  const fornecedores = byName("Fornecedores");
  const clientes = byName("Clientes");

  // caminhos das setas (viewBox 100x100), das caixas externas -> centro
  const arrows = [
    { d: "M50 14 L50 40", color: INTENSITY_COLOR["Baixa-Média"] }, // topo
    { d: "M50 86 L50 60", color: INTENSITY_COLOR["Baixa"] }, // base
    { d: "M14 50 L40 50", color: INTENSITY_COLOR["Baixo"] }, // esquerda
    { d: "M86 50 L60 50", color: INTENSITY_COLOR["Médio"] }, // direita
  ];

  return (
    <div ref={ref}>
      <BlockTitle color="#F87171">5 Forças de Porter</BlockTitle>
      <Reveal y={24}>
        <div className="relative">
          {/* Setas SVG animadas (por trás) — visível em telas médias+ */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
          >
            <defs>
              <marker
                id="porterHead"
                markerWidth="6"
                markerHeight="6"
                refX="4"
                refY="3"
                orient="auto"
              >
                <path d="M0 0 L6 3 L0 6 Z" fill="#EDF1FB" opacity="0.7" />
              </marker>
            </defs>
            {arrows.map((a, i) => (
              <motion.path
                key={i}
                d={a.d}
                fill="none"
                stroke={a.color}
                strokeWidth="0.7"
                strokeLinecap="round"
                markerEnd="url(#porterHead)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: 0.85 } : {}}
                transition={{ duration: 1, delay: 0.4 + i * 0.18, ease: "easeInOut" }}
                style={{ filter: `drop-shadow(0 0 3px ${a.color})` }}
              />
            ))}
          </svg>

          {/* Grade cruz 3x3 */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
            {/* linha 1 */}
            <div className="hidden lg:block" />
            <PorterBox force={entrantes} positionClass="" />
            <div className="hidden lg:block" />

            {/* linha 2 */}
            <PorterBox force={fornecedores} positionClass="" />

            {/* Centro — rivalidade pulsando */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="animate-pulse-glow rounded-2xl"
            >
              <div
                className="glass-strong rounded-2xl p-5 h-full text-center grid place-items-center"
                style={{
                  border: "1.5px solid rgba(248,113,113,0.6)",
                  boxShadow: "0 0 30px rgba(248,113,113,0.35)",
                }}
              >
                <div>
                  <div className="mb-2 flex justify-center">
                    <IntensityBadge intensity="Média-Alta" />
                  </div>
                  <h5
                    className="font-display text-base sm:text-lg text-ink mb-1"
                    style={{ textShadow: "0 0 18px rgba(248,113,113,0.6)" }}
                  >
                    {PORTER.center}
                  </h5>
                  <p className="text-xs text-muted leading-snug">
                    {byName("Rivalidade").note}
                  </p>
                </div>
              </div>
            </motion.div>

            <PorterBox force={clientes} positionClass="" />

            {/* linha 3 */}
            <div className="hidden lg:block" />
            <PorterBox force={substitutos} positionClass="" />
            <div className="hidden lg:block" />
          </div>
        </div>
      </Reveal>
    </div>
  );
}

// ===============================================================
// D) PESTEL — 6 cards com letra grande apagada ao fundo
// ===============================================================
const PESTEL_COLORS = ["#4F9CF9", "#FB923C", "#22D3EE", "#A78BFA", "#34D399", "#F87171"];

function PestelBlock() {
  return (
    <div>
      <BlockTitle color="#22D3EE">PESTEL</BlockTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PESTEL.map((item, i) => {
          const color = PESTEL_COLORS[i % PESTEL_COLORS.length];
          return (
            <Reveal key={i} delay={i * 0.09} y={26}>
              <GlassCard glowColor={color} tilt className="relative overflow-hidden p-6 h-full">
                {/* Letra grande apagada ao fundo */}
                <span
                  className="font-display pointer-events-none absolute -right-2 -bottom-6 leading-none select-none"
                  style={{
                    fontSize: "8rem",
                    color,
                    opacity: 0.1,
                  }}
                >
                  {item.letter}
                </span>
                <div className="relative z-10">
                  <h4
                    className="font-display text-lg mb-2"
                    style={{ color, textShadow: `0 0 14px ${color}55` }}
                  >
                    {item.name}
                  </h4>
                  <p className="text-sm text-muted leading-snug">{item.note}</p>
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

// ===============================================================
// SEÇÃO PRINCIPAL
// ===============================================================
export default function Analise() {
  return (
    <SectionShell id="analise" full={false} maxWidth="max-w-7xl">
      <SectionTitle kicker="FERRAMENTAS DE GESTÃO" align="center">
        {ANALISE_TITLE}
      </SectionTitle>

      <div className="mt-14 space-y-24">
        <SwotBlock />
        <BcgBlock />
        <PorterBlock />
        <PestelBlock />
      </div>
    </SectionShell>
  );
}

// =============================================================
// FONTE ÚNICA DE DADOS — todos os números e textos vêm daqui.
// NÃO inventar valores. Apenas os dados fornecidos no briefing.
// Formato pt-BR (vírgula decimal, ponto de milhar) é aplicado na UI.
// =============================================================

export const PALETTE = {
  bg900: '#05070F',
  bg800: '#0A0E1A',
  blue: '#4F9CF9',
  cyan: '#22D3EE',
  amber: '#FB923C',
  violet: '#A78BFA',
  green: '#34D399',
  red: '#F87171',
  ink: '#EDF1FB',
  muted: '#9DA9C6',
}

// Navegação
export const NAV_LINKS = [
  { id: 'empresa', label: 'Empresa' },
  { id: 'starlink', label: 'Starlink' },
  { id: 'numeros', label: 'Números' },
  { id: 'lancamentos', label: 'Lançamentos' },
  { id: 'ipo', label: 'IPO' },
  { id: 'analise', label: 'Análise' },
  { id: 'conclusao', label: 'Conclusão' },
]

// Ordem completa das seções (para navegação por teclado / snap)
export const SECTION_ORDER = [
  'hero',
  'empresa',
  'modelo',
  'starlink',
  'numeros',
  'rentabilidade',
  'lancamentos',
  'ipo',
  'analise',
  'conclusao',
  'fontes',
]

// ---------- SEÇÃO 1 — HERO ----------
export const HERO = {
  kicker: 'ESTUDO DE CASO · ADMINISTRAÇÃO',
  title: 'SpaceX',
  subtitle: 'Análise quantitativa e qualitativa de uma potência espacial',
  cta: 'Explorar ↓',
}

// ---------- SEÇÃO 2 — A EMPRESA ----------
export const EMPRESA = {
  title: 'A Empresa',
  paragraph:
    'A SpaceX projeta, fabrica e lança foguetes e espaçonaves e opera a Starlink, a maior rede de internet por satélite do mundo. Missão: reduzir o custo de acesso ao espaço e levar a humanidade a Marte.',
  stats: [
    { value: '2002', label: 'Fundação (Elon Musk)' },
    { value: 'Starbase, TX', label: 'Sede — EUA' },
    { value: '25.000+', label: 'Funcionários' },
    { value: 'Jun/2026', label: 'IPO — Nasdaq: SPCX' },
  ],
  timeline: [
    { year: '2002', label: 'Fundação' },
    { year: '2008', label: '1º Falcon 1 em órbita' },
    { year: '2020', label: '1º voo tripulado (Crew Dragon)' },
    { year: '2024', label: 'Valuation US$ 350 bi' },
    { year: '2026', label: 'IPO, o maior da história' },
  ],
}

// ---------- SEÇÃO 3 — MODELO DE NEGÓCIO ----------
export const MODELO = {
  title: 'Três motores de receita',
  caption: 'Receita total em 2025: US$ 18,7 bilhões.',
  engines: [
    {
      key: 'starlink',
      name: 'Starlink (Conectividade)',
      icon: 'dish',
      color: '#4F9CF9',
      percent: 61,
      valueLabel: '61% · US$ 11,4 bi',
      desc: 'Internet de banda larga via satélite (órbita baixa). A maior constelação da história.',
    },
    {
      key: 'espaco',
      name: 'Espaço (Lançamentos)',
      icon: 'rocket',
      color: '#FB923C',
      percent: 22,
      valueLabel: '22% · US$ 4,1 bi',
      desc: 'Falcon 9, Falcon Heavy, cápsula Dragon (NASA) e o foguete Starship.',
    },
    {
      key: 'ia',
      name: 'IA (xAI)',
      icon: 'brain',
      color: '#A78BFA',
      percent: 17,
      valueLabel: '17% · ~US$ 3,2 bi',
      desc: 'Grok, plataforma X e infraestrutura de computação. Adquirida em fev/2026.',
    },
  ],
}

// ---------- SEÇÃO 4 — STARLINK (GLOBO 3D) ----------
export const STARLINK = {
  title: 'Constelação Starlink',
  helper: 'Arraste para girar · role para aproximar',
  hud: [
    '10,3 mi assinantes',
    '6.000+ satélites',
    '160 países',
    'US$ 11,4 bi · 61% da receita',
  ],
}

// ---------- SEÇÃO 5 — RECEITA & CRESCIMENTO ----------
export const RECEITA = {
  title: 'Crescimento acelerado',
  bars: [
    { label: '2024', value: 14.0, display: 'US$ 14,0 bi', estimate: false },
    { label: '2025', value: 18.7, display: 'US$ 18,7 bi', estimate: false },
    { label: '2026E', value: 36.8, display: 'US$ 36,8 bi', estimate: true },
  ],
  callout: '+33% de 2024 para 2025',
  doughnut: [
    { label: 'Starlink', percent: 61, color: '#4F9CF9' },
    { label: 'Espaço', percent: 22, color: '#FB923C' },
    { label: 'IA', percent: 17, color: '#A78BFA' },
  ],
  doughnutCenter: 'US$ 18,7 bi',
  note: 'Starlink é o motor: 61% da receita e US$ 4,4 bi de lucro operacional.',
}

// ---------- SEÇÃO 6 — RENTABILIDADE ----------
export const RENTABILIDADE = {
  title: 'Crescer x lucrar',
  positive: { value: '+ US$ 6,58 bi', label: 'EBITDA ajustado 2025 (caixa operacional positivo)' },
  negative: { value: '– US$ 4,94 bi', label: 'Prejuízo líquido contábil (GAAP) 2025' },
  reasonsTitle: 'Por que dá prejuízo mesmo crescendo?',
  reasons: [
    'Reinvestimento pesado no Starship e em satélites',
    'Integração da xAI (IA), adquirida em 2026',
    '~US$ 2 bi de juros da dívida',
    'Estratégia: capturar mercado agora, lucrar depois.',
  ],
  footnote: 'Prejuízo de crescimento, não de operação ruim.',
}

// ---------- SEÇÃO 7 — LANÇAMENTOS + SIMULADOR ----------
export const LANCAMENTOS = {
  title: 'Domínio absoluto dos lançamentos (2025)',
  stats: [
    { value: 165, display: '165', label: 'lançamentos orbitais' },
    { value: 51, display: '~51%', label: 'de todos do mundo' },
    { value: 85, display: '85%', label: 'dos satélites do mundo' },
    { value: 99.81, display: '99,81%', label: 'sucesso do Falcon 9' },
  ],
  comparison: [
    { name: 'SpaceX', value: 165, highlight: true },
    { name: 'CASC (China)', value: 68, highlight: false },
    { name: 'Rocket Lab', value: 18, highlight: false },
    { name: 'Roscosmos', value: 17, highlight: false },
  ],
  simulator: {
    launchLabel: '🚀 LANÇAR',
    repeatLabel: '↻ Repetir',
    starshipToggle: 'Ver meta Starship',
    reuseBadge: 'Mesmo propulsor: até 32 voos',
    costReference: { value: 54500, display: 'US$ 54.500/kg', label: 'Ônibus Espacial' },
    costFalcon: { value: 2720, display: 'US$ 2.720/kg', label: 'Falcon 9 reutilizável' },
    costStarship: { display: '< US$ 100/kg', label: 'meta Starship' },
    counterLabel: 'custo por kg para a órbita',
    stageOrbit: '→ órbita',
  },
}

// ---------- SEÇÃO 8 — IPO & VALUATION ----------
export const IPO = {
  title: 'O maior IPO da história (jun/2026)',
  ticker: 'NASDAQ: SPCX · US$ 153 · +11% na estreia · maior IPO da história',
  bigValue: 'US$ 1,77 tri',
  bigLabel: 'valor de mercado no IPO',
  // trajetória de preço para o mini-gráfico de linha
  pricePath: [135, 150, 225.64, 153],
  cards: [
    'Estreia 12/06/2026 a US$ 135/ação',
    '~US$ 75 bi captados',
    '6ª maior empresa aberta dos EUA',
    'Elon Musk controla ~85% dos votos',
  ],
  flip: {
    title: 'Valuation em debate',
    front: 'P/S ~141× (muito acima da média)',
    back: 'Morningstar estima valor justo ~US$ 780 bi (~48% abaixo). O mercado precifica o futuro: Starship, IA e Marte.',
  },
}

// ---------- SEÇÃO 9 — ANÁLISE QUALITATIVA ----------
export const SWOT = {
  forcas: {
    title: 'Forças',
    color: '#34D399',
    items: [
      'Custo ~20× menor pela reutilização',
      'Domínio de ~51% dos lançamentos',
      'Integração vertical',
      'Starlink gera US$ 4,4 bi de lucro operacional',
    ],
  },
  fraquezas: {
    title: 'Fraquezas',
    color: '#F87171',
    items: [
      'Prejuízo contábil (~US$ 5 bi)',
      'Dependência de Elon Musk',
      'Starship ainda não operacional (12 voos, 5 falhas)',
      'Valuation esticada (P/S ~141×)',
    ],
  },
  oportunidades: {
    title: 'Oportunidades',
    color: '#4F9CF9',
    items: [
      'Starship: custo < US$ 100/kg, Lua e Marte',
      'Direct-to-Cell (celular via satélite)',
      'Turismo espacial',
      'IA (xAI) e data centers no espaço',
    ],
  },
  ameacas: {
    title: 'Ameaças',
    color: '#FB923C',
    items: [
      'Concorrência: Blue Origin, ULA, Rocket Lab, Amazon Kuiper',
      'Regulação (FAA) e impacto ambiental',
      'Dependência de contratos públicos',
      'Pressão por lucro pós-IPO',
    ],
  },
}

export const BCG = {
  title: 'Matriz BCG',
  quadrants: {
    estrela: { name: 'Estrela', product: 'Starlink', note: 'alto crescimento + liderança' },
    vaca: { name: 'Vaca Leiteira', product: 'Lançamentos Falcon 9', note: 'mercado maduro, domínio ~51%, financia o resto' },
    interrogacao: { name: 'Ponto de Interrogação', product: 'Starship & xAI', note: 'alto potencial, participação a comprovar' },
    abacaxi: { name: 'Abacaxi', product: '', note: 'A SpaceX não tem negócio nesta posição' },
  },
  axisY: 'Crescimento do mercado',
  axisX: 'Participação relativa',
}

export const PORTER = {
  title: '5 Forças de Porter',
  center: 'Rivalidade entre concorrentes',
  forces: [
    { name: 'Rivalidade', intensity: 'Média-Alta', note: 'ULA, Blue Origin, Rocket Lab, CASC' },
    { name: 'Novos entrantes', intensity: 'Baixa-Média', note: 'barreiras altas; mas Amazon (Kuiper) e Blue Origin têm recursos' },
    { name: 'Fornecedores', intensity: 'Baixo', note: 'integração vertical reduz a dependência' },
    { name: 'Clientes', intensity: 'Médio', note: 'poucos grandes clientes (NASA, Pentágono); varejo Starlink pulverizado' },
    { name: 'Substitutos', intensity: 'Baixa', note: 'sem substituto para lançamento; fibra/5G competem com Starlink só em cidades' },
  ],
}

export const PESTEL = [
  { letter: 'P', name: 'Político', note: 'ligação com o governo dos EUA (NASA/Pentágono); geopolítica EUA × China.' },
  { letter: 'E', name: 'Econômico', note: 'juros altos pressionam; queda do custo/kg amplia o mercado.' },
  { letter: 'S', name: 'Social', note: 'internet em áreas remotas; fascínio pelo espaço; debate sobre concentração de poder.' },
  { letter: 'T', name: 'Tecnológico', note: 'reutilização, Starship, IA e Direct-to-Cell — o núcleo da vantagem.' },
  { letter: 'E', name: 'Ambiental', note: 'lixo espacial, poluição luminosa e impacto ambiental de Starbase.' },
  { letter: 'L', name: 'Legal', note: 'licenças FAA/FCC, espectro (EchoStar) e regulação de órbitas.' },
]

export const ANALISE_TITLE = 'Análise qualitativa'

// ---------- SEÇÃO 10 — CONCLUSÃO ----------
export const CONCLUSAO = {
  title: 'Liderança tecnológica em busca de lucro',
  cards: [
    { title: 'Domínio operacional', text: 'custo + Starlink sustentam a liderança global' },
    { title: 'Financeiro em transição', text: 'cresce e gera caixa, mas ainda sem lucro contábil e com valuation esticada' },
    { title: 'Riscos concentrados', text: 'Elon Musk, execução do Starship e concorrência emergente' },
    { title: 'O grande teste', text: 'agora aberta (SPCX), precisa transformar liderança em lucro sustentável' },
  ],
  closing: 'Da Terra a Marte — e agora, à bolsa.',
}

// ---------- SEÇÃO 11 — FOOTER / FONTES ----------
export const FOOTER = {
  nota:
    'A SpaceX foi de capital fechado até jun/2026; dados anteriores são estimativas de mercado. A partir do IPO, os números vêm do prospecto oficial (S-1).',
  fontes:
    'Prospecto S-1 (SEC) · BryceTech · Morningstar · Reuters · CNBC · Sacra · The Motley Fool · Via Satellite · Payload · Aswath Damodaran (NYU Stern) · SpaceX.com · NASASpaceflight · Yahoo Finance',
  academic: 'Trabalho acadêmico — Administração, 3º ano do Ensino Médio · 2026',
}

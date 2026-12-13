import { memo } from 'react'
import type { Motif } from '../data/types'

/* Procedural botanical engravings.
   Used as decorative line art and as the art-directed fallback for any slot
   whose licensed photograph is not present. Deterministic per `seed`. */

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function rng(seed: number) {
  let t = seed
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

const f = (n: number) => n.toFixed(1)

/** Teardrop petal along +x, from 0 to len, half-width w; `ruffle` adds a wavy tip */
function petal(len: number, w: number, ruffle = 0) {
  if (!ruffle) {
    return `M0 0 C${f(len * 0.22)} ${f(-w)} ${f(len * 0.86)} ${f(-w * 1.15)} ${f(len)} 0 C${f(len * 0.86)} ${f(w * 1.15)} ${f(len * 0.22)} ${f(w)} 0 0Z`
  }
  const r = ruffle
  return `M0 0 C${f(len * 0.2)} ${f(-w)} ${f(len * 0.8)} ${f(-w * 1.25)} ${f(len * 0.92)} ${f(-w * 0.55)} Q${f(len + r)} ${f(-w * 0.3)} ${f(len * 0.97)} 0 Q${f(len + r)} ${f(w * 0.3)} ${f(len * 0.92)} ${f(w * 0.55)} C${f(len * 0.8)} ${f(w * 1.25)} ${f(len * 0.2)} ${f(w)} 0 0Z`
}

interface BloomSpec {
  rings: number
  petals: (ring: number) => number
  len: (ring: number, rings: number) => number
  width: (len: number, n: number) => number
  ruffle?: number
  base?: (ring: number, rings: number) => number
  core?: 'spiral' | 'dot' | 'stamens' | 'none'
}

const SPECS: Record<'rose' | 'ranunculus' | 'peony' | 'chrysanthemum', BloomSpec> = {
  rose: {
    rings: 5,
    petals: (r) => [7, 6, 5, 5, 4][r] ?? 4,
    len: (r, n) => 150 * (1 - r / (n + 0.6)),
    width: (l, n) => (l * 2.4) / n,
    base: (r) => 6 + r * 2,
    core: 'spiral',
  },
  ranunculus: {
    rings: 10,
    petals: (r) => 14 - Math.floor(r / 2),
    len: (r, n) => 150 * Math.pow(1 - r / (n + 0.4), 1.05),
    width: (l, n) => (l * 2.9) / n,
    base: (r) => 4 + r * 0.8,
    core: 'dot',
  },
  peony: {
    rings: 5,
    petals: (r) => [9, 9, 8, 8, 7][r] ?? 7,
    len: (r, n) => 158 * (1 - r / (n + 1.1)),
    width: (l, n) => (l * 2.8) / n,
    ruffle: 10,
    base: (r) => 8 + r * 3,
    core: 'stamens',
  },
  chrysanthemum: {
    rings: 6,
    petals: (r) => 30 - r * 3,
    len: (r, n) => 158 * (1 - r / (n + 0.7)),
    width: (l, n) => (l * 1.45) / n,
    base: (r) => 6 + r,
    core: 'dot',
  },
}

function Bloom({ spec, rand, ink, paper }: { spec: BloomSpec; rand: () => number; ink: string; paper: string }) {
  const out: React.ReactNode[] = []
  const twist = rand() * 360
  for (let r = 0; r < spec.rings; r++) {
    const n = spec.petals(r)
    const len = spec.len(r, spec.rings)
    const w = spec.width(len, n)
    const base = spec.base?.(r, spec.rings) ?? 0
    const offset = twist + r * (180 / n) + r * 11
    for (let i = 0; i < n; i++) {
      const a = offset + (360 / n) * i + (rand() - 0.5) * 6
      const l = len * (0.92 + rand() * 0.14)
      out.push(
        <path
          key={`${r}-${i}`}
          d={petal(l, w * (0.9 + rand() * 0.2), spec.ruffle ? spec.ruffle * (0.6 + rand() * 0.8) : 0)}
          transform={`rotate(${f(a)}) translate(${f(base)} 0)`}
          fill={paper}
          stroke={ink}
          strokeWidth={r === 0 ? 1.1 : 0.9}
          strokeOpacity={0.55 + (r / spec.rings) * 0.35}
        />,
      )
      // fine vein on outer rings
      if (r < 2 && spec.petals(r) < 16) {
        out.push(
          <path
            key={`v${r}-${i}`}
            d={`M${f(base + 8)} 0 Q${f(base + l * 0.5)} ${f((rand() - 0.5) * 6)} ${f(base + l * 0.82)} 0`}
            transform={`rotate(${f(a)})`}
            fill="none"
            stroke={ink}
            strokeWidth={0.5}
            strokeOpacity={0.3}
          />,
        )
      }
    }
  }
  if (spec.core === 'spiral') {
    out.push(<path key="core" d="M0 0 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -10 0 a9 9 0 1 1 18 0 a13 13 0 1 1 -26 0" fill={paper} stroke={ink} strokeWidth={0.9} strokeOpacity={0.85} />)
  } else if (spec.core === 'dot') {
    out.push(<circle key="core" r={7} fill={paper} stroke={ink} strokeWidth={0.9} strokeOpacity={0.8} />)
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2
      out.push(<circle key={`d${i}`} cx={f(Math.cos(a) * 4)} cy={f(Math.sin(a) * 4)} r={0.9} fill={ink} fillOpacity={0.6} />)
    }
  } else if (spec.core === 'stamens') {
    for (let i = 0; i < 40; i++) {
      const a = rand() * Math.PI * 2
      const d = 4 + rand() * 18
      out.push(<circle key={`s${i}`} cx={f(Math.cos(a) * d)} cy={f(Math.sin(a) * d)} r={1.2 + rand()} fill={ink} fillOpacity={0.45} />)
    }
  }
  return <>{out}</>
}

function Tulip({ ink, paper, rand }: { ink: string; paper: string; rand: () => number }) {
  const lean = (rand() - 0.5) * 10
  return (
    <g transform={`rotate(${f(lean)} 200 470)`}>
      <path d="M200 480 C198 420 204 340 200 250" fill="none" stroke={ink} strokeWidth={1.4} strokeOpacity={0.75} />
      <path d="M200 430 C160 400 140 340 150 280 C170 330 190 370 200 420Z" fill={paper} stroke={ink} strokeWidth={1} strokeOpacity={0.6} />
      <path d="M200 400 C236 380 262 330 256 270 C236 318 214 350 200 392Z" fill={paper} stroke={ink} strokeWidth={1} strokeOpacity={0.6} />
      <path d="M200 255 C150 250 132 190 146 120 C160 150 176 170 200 176Z" fill={paper} stroke={ink} strokeWidth={1.1} strokeOpacity={0.8} />
      <path d="M200 255 C250 250 268 190 254 120 C240 150 224 170 200 176Z" fill={paper} stroke={ink} strokeWidth={1.1} strokeOpacity={0.8} />
      <path d="M200 256 C168 240 162 170 200 104 C238 170 232 240 200 256Z" fill={paper} stroke={ink} strokeWidth={1.2} strokeOpacity={0.9} />
      <path d="M200 240 C190 200 192 150 200 118" fill="none" stroke={ink} strokeWidth={0.5} strokeOpacity={0.35} />
      <path d="M176 236 C166 200 164 160 168 136" fill="none" stroke={ink} strokeWidth={0.5} strokeOpacity={0.3} />
      <path d="M224 236 C234 200 236 160 232 136" fill="none" stroke={ink} strokeWidth={0.5} strokeOpacity={0.3} />
    </g>
  )
}

function Orchid({ ink, paper, rand }: { ink: string; paper: string; rand: () => number }) {
  const flower = (x: number, y: number, s: number, rot: number, k: string) => (
    <g key={k} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 120, 240].map((a) => (
        <path key={a} d={petal(70, 16)} transform={`rotate(${a - 90})`} fill={paper} stroke={ink} strokeWidth={1} strokeOpacity={0.7} />
      ))}
      {[-20, 200].map((a) => (
        <path key={a} d={petal(64, 34)} transform={`rotate(${a})`} fill={paper} stroke={ink} strokeWidth={1} strokeOpacity={0.8} />
      ))}
      <path d="M0 8 C-18 22 -16 46 0 52 C16 46 18 22 0 8Z" fill={paper} stroke={ink} strokeWidth={1.1} strokeOpacity={0.9} />
      <path d="M-6 30 Q0 40 6 30" fill="none" stroke={ink} strokeWidth={0.6} strokeOpacity={0.5} />
      <circle r={5} fill={paper} stroke={ink} strokeWidth={0.9} strokeOpacity={0.8} />
    </g>
  )
  const j = () => (rand() - 0.5) * 8
  return (
    <g>
      <path d="M60 470 C90 360 150 230 260 170 C300 150 336 150 360 160" fill="none" stroke={ink} strokeWidth={1.3} strokeOpacity={0.7} />
      {flower(130 + j(), 330, 0.72, -14, 'a')}
      {flower(190 + j(), 232, 0.92, 6, 'b')}
      {flower(282, 166 + j(), 0.78, 18, 'c')}
      <ellipse cx={348} cy={163} rx={9} ry={6} fill={paper} stroke={ink} strokeOpacity={0.7} />
    </g>
  )
}

function Leaf({ ink, paper, rand }: { ink: string; paper: string; rand: () => number }) {
  const leaves = []
  for (let i = 0; i < 9; i++) {
    const y = 440 - i * 42
    const side = i % 2 ? 1 : -1
    const len = 120 - i * 9 + rand() * 12
    leaves.push(
      <g key={i} transform={`translate(${200 + Math.sin(i * 0.6) * 6} ${y}) rotate(${side > 0 ? -38 - rand() * 10 : -142 + rand() * 10})`}>
        <path d={petal(len, len * 0.24)} fill={paper} stroke={ink} strokeWidth={1} strokeOpacity={0.75} />
        <path d={`M4 0 L${f(len * 0.92)} 0`} stroke={ink} strokeWidth={0.6} strokeOpacity={0.45} />
      </g>,
    )
  }
  return (
    <g>
      <path d="M200 490 C204 380 192 260 200 60" fill="none" stroke={ink} strokeWidth={1.3} strokeOpacity={0.75} />
      {leaves}
    </g>
  )
}

function Greenhouse({ ink }: { ink: string }) {
  const lines = []
  const vx = 200
  const vy = 230
  // roof ridges / gables receding
  for (let i = 0; i < 7; i++) {
    const t = Math.pow(0.72, i)
    const w = 360 * t
    const h = 300 * t
    const y = vy + 250 * t
    lines.push(
      <path
        key={`g${i}`}
        d={`M${f(vx - w / 2)} ${f(y)} L${f(vx - w / 2)} ${f(y - h * 0.55)} L${f(vx)} ${f(y - h)} L${f(vx + w / 2)} ${f(y - h * 0.55)} L${f(vx + w / 2)} ${f(y)}`}
        fill="none"
        stroke={ink}
        strokeWidth={1.1 * t + 0.3}
        strokeOpacity={0.75}
      />,
    )
  }
  // converging bed lines
  for (let k = -4; k <= 4; k++) {
    lines.push(<path key={`b${k}`} d={`M${vx + k * 70} 500 L${vx + k * 6} ${vy + 18}`} stroke={ink} strokeWidth={0.7} strokeOpacity={0.4} />)
  }
  // glazing bars
  for (let k = -3; k <= 3; k++) {
    lines.push(<path key={`r${k}`} d={`M${vx + k * 30} ${vy - 70} L${vx + k * 60} ${vy - 180}`} stroke={ink} strokeWidth={0.5} strokeOpacity={0.3} />)
  }
  // rows of small blooms
  for (let k = -3; k <= 3; k++) {
    for (let d = 0; d < 6; d++) {
      const t = Math.pow(0.7, d)
      const x = vx + k * 60 * t + k * 4
      const y = vy + 18 + 230 * t
      lines.push(<circle key={`f${k}-${d}`} cx={f(x)} cy={f(y)} r={f(5 * t + 1)} fill="none" stroke={ink} strokeOpacity={0.55} strokeWidth={0.7} />)
    }
  }
  return <g>{lines}</g>
}

export interface PlateProps {
  motif: Motif
  tones: [string, string]
  seed?: string
  label?: string
  className?: string
  /** Pure line art on transparent ground, for decorative use */
  bare?: boolean
}

export const BotanicalPlate = memo(function BotanicalPlate({ motif, tones, seed = motif, label, className, bare }: PlateProps) {
  const [paper, ink] = tones
  const rand = rng(hash(seed))
  const id = `p${hash(seed + motif).toString(36)}`
  const scale = 0.92 + rand() * 0.16
  const dx = (rand() - 0.5) * 40
  const dy = (rand() - 0.5) * 30
  const fillPaper = bare ? 'var(--plate-fill, transparent)' : paper

  let art: React.ReactNode
  if (motif === 'tulip') art = <Tulip ink={ink} paper={fillPaper} rand={rand} />
  else if (motif === 'orchid') art = <Orchid ink={ink} paper={fillPaper} rand={rand} />
  else if (motif === 'leaf') art = <Leaf ink={ink} paper={fillPaper} rand={rand} />
  else if (motif === 'greenhouse') art = <Greenhouse ink={ink} />
  else
    art = (
      <g transform={`translate(${200 + dx} ${250 + dy}) scale(${f(scale)})`}>
        <Bloom spec={SPECS[motif]} rand={rand} ink={ink} paper={fillPaper} />
      </g>
    )

  return (
    <svg
      className={className}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {!bare && (
        <>
          <defs>
            <radialGradient id={id} cx="50%" cy="42%" r="75%">
              <stop offset="0%" stopColor="#fffdf9" stopOpacity="0.55" />
              <stop offset="100%" stopColor={paper} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="500" fill={paper} />
          <rect width="400" height="500" fill={`url(#${id})`} />
        </>
      )}
      {art}
    </svg>
  )
})

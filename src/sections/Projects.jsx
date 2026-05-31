import { motion } from 'framer-motion'
import { ArrowUpRight, Terminal } from 'lucide-react'
import { projects } from '../data/content'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'

/* Wireframe-style schematic visuals — different per project */
function SchematicVisual({ project }) {
  if (project.title === 'RUMBLR') return <SchematicAudio />
  if (project.title === 'HYDRO HEARD') return <SchematicMap />
  if (project.title === 'dAilygrInd') return <SchematicMatch />
  if (project.title === 'RENO') return <SchematicAgent />
  return null
}

function SchematicAudio() {
  // Oscilloscope-style waveform
  return (
    <svg viewBox="0 0 600 320" className="absolute inset-0 w-full h-full">
      {/* Grid */}
      <defs>
        <pattern id="osc-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1f1f2a" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="600" height="320" fill="url(#osc-grid)" />

      {/* Center line */}
      <line x1="0" y1="160" x2="600" y2="160" stroke="#1f1f2a" strokeWidth="0.8" />

      {/* Axis labels */}
      <text x="10" y="20" className="font-mono" fontSize="9" fill="#5a5a6a">AMPLITUDE</text>
      <text x="540" y="312" className="font-mono" fontSize="9" fill="#5a5a6a">TIME (s)</text>

      {/* Animated waveform */}
      {[...Array(120)].map((_, i) => {
        const x = i * 5
        const f1 = Math.sin(i * 0.15) * 50
        const f2 = Math.sin(i * 0.35) * 25
        const f3 = Math.sin(i * 0.65) * 12
        const y = 160 + f1 + f2 + f3
        return (
          <circle key={i} cx={x} cy={y} r="1.4" fill="#00ffaa" opacity={0.7 + Math.sin(i * 0.2) * 0.3}>
            <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" begin={`${(i * 0.04) % 2}s`} repeatCount="indefinite" />
          </circle>
        )
      })}

      {/* Connecting line */}
      <path
        d={(() => {
          let d = ''
          for (let i = 0; i < 120; i++) {
            const x = i * 5
            const y = 160 + Math.sin(i * 0.15) * 50 + Math.sin(i * 0.35) * 25 + Math.sin(i * 0.65) * 12
            d += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`
          }
          return d
        })()}
        fill="none"
        stroke="#00ffaa"
        strokeWidth="0.6"
        opacity="0.5"
      />

      {/* Markers */}
      <line x1="200" y1="40" x2="200" y2="280" stroke="#fde047" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.5" />
      <line x1="420" y1="40" x2="420" y2="280" stroke="#fde047" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.5" />
      <text x="205" y="50" className="font-mono" fontSize="9" fill="#fde047">t1</text>
      <text x="425" y="50" className="font-mono" fontSize="9" fill="#fde047">t2</text>
    </svg>
  )
}

function SchematicMap() {
  // Geographic scatter with rectangular nodes
  return (
    <svg viewBox="0 0 600 320" className="absolute inset-0 w-full h-full">
      <defs>
        <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1f1f2a" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="600" height="320" fill="url(#map-grid)" />

      {/* Axes */}
      <line x1="40" y1="280" x2="560" y2="280" stroke="#2a2a36" strokeWidth="0.8" />
      <line x1="40" y1="40" x2="40" y2="280" stroke="#2a2a36" strokeWidth="0.8" />

      <text x="46" y="20" className="font-mono" fontSize="9" fill="#5a5a6a">FACILITIES (n=1103)</text>
      <text x="510" y="304" className="font-mono" fontSize="9" fill="#5a5a6a">LON</text>

      {/* Data points — clustered like US data centers */}
      {[
        [80, 180], [120, 200], [110, 160], [150, 175],   // west
        [200, 150], [230, 220], [250, 180], [280, 200],
        [320, 170], [350, 210], [330, 190], [360, 230],  // central
        [410, 160], [440, 200], [430, 180], [460, 175],
        [490, 150], [520, 195], [510, 215], [540, 165],  // east
        [195, 110], [260, 130], [340, 100], [420, 115],
        [165, 240], [225, 250], [290, 245], [395, 240],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <rect x={cx - 4} y={cy - 4} width="8" height="8" fill="none" stroke="#00ffaa" strokeWidth="0.8" opacity={0.4 + (i % 5) * 0.15}>
            <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" begin={`${(i * 0.1) % 2.5}s`} repeatCount="indefinite" />
          </rect>
          {i % 3 === 0 && (
            <circle cx={cx} cy={cy} r="12" fill="none" stroke="#00ffaa" strokeWidth="0.5" opacity="0.3" />
          )}
        </g>
      ))}

      {/* Highlighted prospects */}
      {[[200, 150], [320, 170], [490, 150]].map(([cx, cy], i) => (
        <g key={`hi-${i}`}>
          <rect x={cx - 6} y={cy - 6} width="12" height="12" fill="none" stroke="#fde047" strokeWidth="1" />
          <text x={cx + 10} y={cy - 4} className="font-mono" fontSize="8" fill="#fde047">PRIORITY</text>
        </g>
      ))}
    </svg>
  )
}

function SchematicMatch() {
  // Two-column matching visual with connecting lines
  return (
    <svg viewBox="0 0 600 320" className="absolute inset-0 w-full h-full">
      <defs>
        <pattern id="m-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1f1f2a" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="600" height="320" fill="url(#m-grid)" />

      <text x="80" y="40" className="font-mono" fontSize="10" fill="#5a5a6a">RESUMES</text>
      <text x="450" y="40" className="font-mono" fontSize="10" fill="#5a5a6a">JOBS</text>

      {/* Left column */}
      {[80, 130, 180, 230, 270].map((y, i) => (
        <rect key={`l${i}`} x="60" y={y} width="120" height="22" fill="none" stroke="#00ffaa" strokeWidth="0.6" opacity={0.5 + i * 0.1} />
      ))}
      {/* Right column */}
      {[90, 140, 190, 240].map((y, i) => (
        <rect key={`r${i}`} x="420" y={y} width="120" height="22" fill="none" stroke="#00ffaa" strokeWidth="0.6" opacity={0.5 + i * 0.1} />
      ))}

      {/* Connecting matches */}
      <line x1="180" y1="91" x2="420" y2="101" stroke="#00ffaa" strokeWidth="0.5" opacity="0.6" />
      <line x1="180" y1="141" x2="420" y2="201" stroke="#00ffaa" strokeWidth="0.5" opacity="0.6" />
      <line x1="180" y1="191" x2="420" y2="151" stroke="#fde047" strokeWidth="0.8" opacity="0.8" />
      <line x1="180" y1="241" x2="420" y2="251" stroke="#00ffaa" strokeWidth="0.5" opacity="0.4" />

      <text x="240" y="160" className="font-mono" fontSize="9" fill="#fde047">match=0.94</text>
    </svg>
  )
}

function SchematicAgent() {
  // Decision tree / agent loop diagram
  return (
    <svg viewBox="0 0 600 320" className="absolute inset-0 w-full h-full">
      <defs>
        <pattern id="a-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1f1f2a" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="600" height="320" fill="url(#a-grid)" />

      {/* Center: agent node */}
      <rect x="260" y="140" width="80" height="40" fill="none" stroke="#00ffaa" strokeWidth="1.2" />
      <text x="300" y="165" textAnchor="middle" className="font-mono" fontSize="11" fill="#00ffaa">AGENT</text>

      {/* Tool nodes around */}
      {[
        [80, 80, 'INGEST'],
        [80, 240, 'EDA'],
        [520, 80, 'VIZ'],
        [520, 240, 'OUTPUT'],
      ].map(([x, y, label], i) => (
        <g key={i}>
          <rect x={x - 35} y={y - 15} width="70" height="30" fill="none" stroke="#5a5a6a" strokeWidth="0.8" />
          <text x={x} y={y + 4} textAnchor="middle" className="font-mono" fontSize="9" fill="#a8a8b4">{label}</text>
          <line x1={x + (x < 300 ? 30 : -30)} y1={y} x2={300 + (x < 300 ? -40 : 40)} y2={160} stroke="#00ffaa" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.5" className="dash-flow" />
        </g>
      ))}

      {/* Loop arrow */}
      <path d="M 340 150 Q 380 130 380 160 Q 380 190 340 170" fill="none" stroke="#fde047" strokeWidth="0.8" />
      <text x="395" y="165" className="font-mono" fontSize="9" fill="#fde047">loop</text>
    </svg>
  )
}

function ProjectCard({ project, idx }) {
  return (
    <Reveal delay={idx * 0.08}>
      <motion.article
        whileHover={{ y: -2 }}
        transition={{ duration: 0.3 }}
        className="group relative card hover:border-volt/40 transition-colors"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-ink-line px-6 py-3">
          <div className="flex items-center gap-3">
            <Terminal size={12} className="text-volt" />
            <span className="meta meta-bright">{project.code}</span>
            <span className="meta hidden md:inline">·</span>
            <span className="meta hidden md:inline">{project.classification}</span>
          </div>
          <div className="flex items-center gap-3">
            {project.featured && <span className="pill pill-amber">FEATURED</span>}
            <span className="pill pill-volt">
              <span className="w-1 h-1 bg-volt" />
              {project.status}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Visual */}
          <div
            className={`relative overflow-hidden bg-ink ${
              project.featured
                ? 'lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] border-b lg:border-b-0 lg:border-r border-ink-line'
                : 'lg:col-span-5 aspect-[16/9] lg:aspect-auto lg:min-h-[300px] border-b lg:border-b-0 lg:border-r border-ink-line'
            }`}
          >
            <SchematicVisual project={project} />
            {/* Corner ticks */}
            <div className="absolute top-2 left-2 w-2 h-2 border-l border-t border-volt/40" />
            <div className="absolute top-2 right-2 w-2 h-2 border-r border-t border-volt/40" />
            <div className="absolute bottom-2 left-2 w-2 h-2 border-l border-b border-volt/40" />
            <div className="absolute bottom-2 right-2 w-2 h-2 border-r border-b border-volt/40" />
          </div>

          {/* Body */}
          <div className="lg:col-span-7 p-8 md:p-10">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="font-display uppercase text-3xl md:text-5xl text-bone leading-[0.95] tracking-tight group-hover:text-volt transition-colors duration-500">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-volt">{project.subtitle}</p>
              </div>
              <ArrowUpRight
                size={20}
                className="flex-shrink-0 text-bone-muted group-hover:text-volt group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500"
              />
            </div>

            <p className="text-sm md:text-base text-bone-dim leading-relaxed text-pretty mt-5">
              {project.description}
            </p>

            <ul className="mt-6 space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-bone-dim">
                  <span className="text-volt mt-1 font-mono text-[10px]">▸</span>
                  <span className="text-pretty">{h}</span>
                </li>
              ))}
            </ul>

            {project.metrics?.length > 0 && (
              <div className="grid grid-cols-3 gap-px bg-ink-line border border-ink-line mt-7">
                {project.metrics.map((m) => (
                  <div key={m.label} className="bg-ink-surface p-4">
                    <div className="font-display text-2xl md:text-3xl text-volt leading-none">
                      {m.value}
                    </div>
                    <div className="meta mt-2">{m.label}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="pill hover:text-bone hover:border-bone/40 transition-colors">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 md:py-44">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10">
        <SectionHeader
          code="03.PRJ"
          kicker="artifacts"
          title="THINGS BUILT."
          lead="Four artifacts spanning bioacoustics, climate tech, NLP, and agentic AI."
        />

        <div className="space-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.code} project={p} idx={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

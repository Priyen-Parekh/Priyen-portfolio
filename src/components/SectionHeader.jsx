import Reveal from './Reveal'

export default function SectionHeader({ code, kicker, title, lead }) {
  return (
    <div className="mb-16 md:mb-20">
      <Reveal>
        <div className="flex items-center gap-4 mb-8">
          <span className="meta meta-bright">§ {code}</span>
          <span className="h-px flex-1 max-w-[120px] bg-volt/40" />
          <span className="meta">{kicker}</span>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display text-4xl md:text-6xl lg:text-[5rem] leading-[0.9] tracking-[-0.05em] uppercase text-bone text-balance">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.2}>
          <p className="mt-6 text-base md:text-lg text-bone-dim max-w-2xl leading-relaxed text-pretty">
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  )
}

import { Section, H2, Reveal } from './ui'
import { inside } from '../data'

export default function Inside() {
  return (
    <Section id="inside" tone="ink">
      <Reveal className="max-w-2xl">
        <p className="font-semibold text-marigold">It’s free to join.</p>
        <H2 className="mt-2">But the conversations can be priceless.</H2>
        <p className="mt-5 text-lg text-white/75">Inside EleventX, you’ll get access to:</p>
      </Reveal>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {inside.map(({ icon: Icon, title, text, chips, note }, i) => (
          <Reveal key={title} delay={i * 0.08} className="h-full">
            <article className="flex h-full flex-col rounded-3xl bg-white p-6 text-ink sm:p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-marigold text-ink"><Icon className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="mt-5 font-display text-2xl font-extrabold">{title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{text}</p>
              {chips && (
                <>
                  {i === 0 && <p className="mt-4 text-sm font-bold">Topics can include:</p>}
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {chips.map((c) => <li key={c} className="rounded-full bg-mist px-3 py-1 text-[13px] font-semibold">{c}</li>)}
                  </ul>
                </>
              )}
              {note && <p className="mt-auto pt-5 font-semibold leading-snug text-hibiscus">{note}</p>}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

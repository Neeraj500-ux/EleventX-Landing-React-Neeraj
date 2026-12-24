import { Section, Label, H2 } from './ui'
import { Mic2, MessagesSquare, Users } from 'lucide-react'

const offerings = [
  [Mic2, 'Live Masterclasses', 'Work through real event decisions with experienced professionals.'],
  [MessagesSquare, 'Live Q&A Sessions', 'Ask how to handle a last-minute brief change or prepare for a promotion.'],
  [Users, 'Like-Minded Event Professionals', 'Swap ideas with people who know what it takes to manage crews, vendors and clients.'],
]

export default function Inside() {
  return (
    <Section id="inside" className="bg-gradient-to-br from-[#002f83] via-ink to-[#602866] text-white">
      <Label>What’s included</Label>
      <H2>Inside the community</H2>
      <div className="mt-7 grid gap-5 md:grid-cols-3 md:gap-9">
        {offerings.map(([Icon, title, text]) => (
          <article key={title} className="flex gap-4 border-t border-white/25 pt-5 md:block">
            <Icon className="shrink-0 text-marigold md:mb-5" size={30} />
            <div>
              <h3 className="font-display text-xl font-bold leading-tight sm:text-2xl">{title}</h3>
              <p className="mt-2 text-white/85">{text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-7 border-l-4 border-marigold bg-white/10 p-4 sm:p-6">
        <h3 className="mb-2 font-bold text-marigold">Sample masterclass topics</h3>
        Client communication · Leadership on site · Career planning · Managing energy on show days
      </div>
    </Section>
  )
}

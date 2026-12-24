import { Section, Label, H2, Cta } from './ui'
import { Compass, TrendingUp, ShieldCheck, Eye, Award } from 'lucide-react'

export function About() {
  return (
    <Section id="about">
      <div className="split">
        <div>
          <Label>What is EleventX?</Label>
          <H2>A place to learn from people who work in events.</H2>
        </div>
        <div>
          <p className="mb-6 text-lg">EleventX is a free WhatsApp community for early and mid-career event professionals. Learn from experienced peers, practise decisions you face at work and plan your next move.</p>
          <Cta />
        </div>
      </div>
    </Section>
  )
}

const pillars = [
  [Compass, 'Clarity', 'Choose your next role.'],
  [TrendingUp, 'Capability', 'Build the skills it takes.'],
  [ShieldCheck, 'Confidence', 'Speak up in client meetings.'],
  [Eye, 'Recognition', 'Show the impact of your work.'],
  [Award, 'Growth', 'Take on bigger responsibilities.'],
]

export function Growth() {
  return (
    <Section id="growth" className="bg-[#f1f5fc]">
      <Label>What you’ll develop</Label>
      <H2>Five career growth pillars</H2>
      <ul className="mt-6 grid gap-3 lg:grid-cols-5 lg:gap-6">
        {pillars.map(([Icon, title, text]) => (
          <li key={title} className="flex items-center gap-3 border-t border-ink/15 pt-3 lg:block lg:pt-6">
            <Icon className="shrink-0 text-[#002f83] lg:mb-4" />
            <div><strong>{title}</strong> <span className="text-ink/80 lg:mt-1 lg:block">{text}</span></div>
          </li>
        ))}
      </ul>
      <div id="how" className="mt-8 bg-ink p-5 text-white sm:p-8">
        <h3 className="font-display text-2xl font-bold">Your growth journey</h3>
        <p className="mt-1 text-white/80">Try this after each event.</p>
        <ol className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {['Learn|Pick up a technique.', 'Ask|Discuss a challenge.', 'Connect|Compare notes with peers.', 'Grow|Try it at your next event.'].map((item, i) => {
            const [title, text] = item.split('|')
            return <li key={title}><strong className="text-marigold">0{i+1} / {title}</strong><p className="mt-1 text-sm">{text}</p></li>
          })}
        </ol>
      </div>
    </Section>
  )
}

export function Future() {
  return (
    <Section id="future" className="bg-[#fff6e6] text-center">
      <div className="mx-auto max-w-3xl">
        <H2>Your Career Deserves More Than Just Another Busy Year.</H2>
        <p className="mx-auto mt-5 max-w-2xl text-lg">Even if you’re happy in your role, imagine leading the client pitch a year from now. What would you like to practise today?</p>
      </div>
    </Section>
  )
}

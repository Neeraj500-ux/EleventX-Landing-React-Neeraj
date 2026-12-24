import { Section, H2 } from './ui'
import { Plus } from 'lucide-react'

const questions = [
  ['Is EleventX really free?', 'Yes. There’s no membership fee or required course purchase.'],
  ['Who can join?', 'Anyone working in events, from new coordinators to experienced team leads. There’s no minimum experience requirement.'],
  ['Is EleventX a recruitment platform?', 'No. EleventX focuses on learning and peer conversations. We don’t recruit candidates or promise placements.'],
  ['What happens after I join?', 'Look for updates in WhatsApp about upcoming masterclasses, live Q&A sessions and community activities.'],
  ['Are the sessions live?', 'Yes. You can bring questions to live masterclasses and Q&A sessions.'],
  ['Who can see my WhatsApp details?', 'Treat your phone number and profile as potentially visible to admins and people in groups you join. Review your WhatsApp privacy settings before joining and avoid sharing confidential client details.'],
]

export default function Faq() {
  return (
    <Section id="faq">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        <H2>Frequently asked questions</H2>
        <div className="divide-y divide-ink/15 border-y border-ink/15">
          {questions.map(([question, answer]) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold">
                {question}<Plus aria-hidden="true" className="shrink-0 group-open:rotate-45" />
              </summary>
              <p className="pb-5 text-ink/80">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}

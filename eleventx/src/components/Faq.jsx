import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section, H2 } from './ui'
import { faqs } from '../data'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <Section id="faq">
      <div className="mx-auto max-w-3xl">
        <H2>Frequently Asked Questions</H2>
        <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div key={q}>
                <h3>
                  <button className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-display text-lg font-bold" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {q}
                    <Plus className={`h-5 w-5 shrink-0 text-hibiscus transition-transform ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                      <p className="pb-5 leading-relaxed text-ink/75">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

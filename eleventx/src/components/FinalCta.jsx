import { Cta, H2, Reveal } from './ui'

export default function FinalCta() {
  return (
    <>
      <section className="relative overflow-hidden bg-marigold text-ink">
        <Reveal className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-24">
          <H2>Don’t wait until you feel stuck to start thinking about your career.</H2>
          <p className="mx-auto mt-5 max-w-xl text-lg">You don’t need a perfect plan. You don’t need all the answers. You just need to take the next useful step.</p>
          <p className="mt-5 font-display text-xl font-bold">Join EleventX today.</p>
          <p className="mx-auto mt-1 max-w-xl">Meet people. Learn from experience. Ask better questions. Build better skills. Create your next career move.</p>
          <div className="mt-8"><Cta tone="ink">JOIN THE FREE WHATSAPP COMMUNITY</Cta></div>
          <p className="mt-4 text-sm font-medium">No fee. No pressure. Just an opportunity to grow.</p>
        </Reveal>
      </section>
      <footer className="bg-ink px-5 py-8 text-center text-sm text-white/70">
        <img src="/Neeraj.png" alt="EleventX" width="2172" height="724" className="mx-auto mb-3 w-48 rounded-xl bg-white" />
        <p className="mt-1">The Career Growth Community for Event Professionals</p>
      </footer>
    </>
  )
}

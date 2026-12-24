import { Section, Label, H2, Cta } from './ui'
export default function Difference() {
  return (
    <Section id="difference" className="cross bg-ink text-white">
      <div className="max-w-3xl">
        <Label>Our community promise</Label>
        <H2>It's free to join. <span className="text-marigold">But the conversations can be priceless.</span></H2>
        <h3 className="mt-6 text-xl font-bold">This isn't another WhatsApp group.</h3>
        <p className="mb-6 mt-2 max-w-xl">We keep conversations focused on work, from negotiating with a vendor to asking for a raise. No random forwards. No pressure to buy a course. No unrealistic promises.</p>
        <Cta />
      </div>
    </Section>
  )
}

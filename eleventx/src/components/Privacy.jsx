import { useState } from 'react'
import { collectors, preferences, savePreferences } from '../tracking'

export default function Privacy() {
  const [choices, setChoices] = useState(preferences)
  const [error, setError] = useState(false)
  if (!collectors.length) return null

  function update(purpose, enabled) {
    const next = { ...choices, [purpose]: enabled }
    if (savePreferences(next)) setChoices(next)
    setError(preferences()[purpose] !== enabled)
  }

  return (
    <details className="mx-auto mt-4 max-w-md">
      <summary className="cursor-pointer py-2 underline">Privacy preferences</summary>
      <p>Optional tracking is off until you enable it. Change your choices here at any time.</p>
      {collectors.map(([purpose]) => (
        <label key={purpose} className="flex items-center gap-3 py-3 text-left">
          <input type="checkbox" checked={choices[purpose] === true} onChange={e => update(purpose, e.target.checked)} />
          {purpose === 'Analytics' ? 'Analytics for page views and Join clicks' : 'Advertising measurement for Join clicks'}
        </label>
      ))}
      {error && <p role="alert">Your browser couldn’t save this change.</p>}
    </details>
  )
}

import { Section, Label, H2 } from './ui'
import { useState } from 'react'
import { founder } from '../config'

export default function VideoIntro() {
  const [playing, setPlaying] = useState(false)
  const { name, photo, bio, videoId } = founder
  const video = /^[\w-]{11}$/.test(videoId)
  return (
    <Section id="founder">
      <div className="split">
        <div>
          <Label>Meet the founder</Label>
          <H2>Built by Someone Who Has Lived the Journey.</H2>
        </div>
        <div className="space-y-4">
          {photo && <img src={photo} loading="lazy" alt={name} className="h-28 w-28 rounded-full object-cover" />}
          {name && <h3 className="text-xl font-bold">{name}</h3>}
          <p className="text-lg">{bio || 'The idea behind EleventX came from a familiar challenge in events. When every deadline belongs to a client, it’s easy to put your own career plans on hold.'}</p>
          {video && (playing
            ? <iframe title="EleventX founder introduction" className="aspect-video w-full" allowFullScreen allow="autoplay" src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`} />
            : <button className="join bg-ink px-6 py-4 font-bold text-white" onClick={() => setPlaying(true)}>Watch the introduction on YouTube</button>)}
        </div>
      </div>
    </Section>
  )
}

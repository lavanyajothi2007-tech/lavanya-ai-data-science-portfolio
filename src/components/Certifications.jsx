import Section from './Section.jsx'
import { certifications } from '../data.js'

export default function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications & learning" title="Credentials that support continuous learning">
      <p className="mb-6 max-w-2xl text-mute">
        A collection of technical courses, applied-skills credentials, knowledge badges, workshops, and job simulations.
        Credential links are shown when an official verification URL is available.
      </p>
      <div className="mb-5 flex flex-wrap gap-2">
        <span className="tag">{certifications.length} learning records</span>
        <span className="tag">AI · Data · Cloud · Security · SQL</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <article key={c.title} className="card flex h-full flex-col">
            {c.date && <p className="mb-1 font-mono text-xs text-accent">{c.date}</p>}
            <h3 className="text-lg font-semibold leading-snug">{c.title}</h3>
            {c.issuer && <p className="mt-2 text-mute">{c.issuer}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {c.category && <span className="tag">{c.category}</span>}
            </div>
            <div className="mt-auto pt-5">
              {c.url ? (
                <a className="btn" href={c.url} target="_blank" rel="noopener noreferrer">View Credential ↗</a>
              ) : (
                <p className="text-xs text-mute">Verification link not added yet</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

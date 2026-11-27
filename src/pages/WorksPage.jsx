import { PROJECTS, FILTERS } from '../data/projects'
import PageHero from '../components/ui/PageHero'
import Pill from '../components/ui/Pill'
import HorizontalGallery, { PhotoCard } from '../components/ui/HorizontalGallery'
import NextLink from '../components/ui/NextLink'

const PROJECT_IMAGES = PROJECTS.flatMap(p =>
  p.images.map(img => ({ src: img.src, colors: img.colors || p.colors }))
)
const grad = (c) => `linear-gradient(135deg,${c[0]},${c[1]})`

/**
 * WorksPage – route #works. Sections:
 *  hero + filter buttons → index list (hover shows a floating preview) →
 *  3 stacked case-study cards (sticky) → "Built for fun" horizontal gallery → next link.
 * All project content comes from data/projects.js.
 */
export default function WorksPage() {
  return (
    <div className="view" id="v-works">
      <PageHero label="Selected work" first="All" second="Work">
        <div className="fl rv">
          {FILTERS.map((f) => (
            <button key={f.key} className={`pill${f.key === 'all' ? ' on' : ''}`} data-f={f.key}>{f.label}</button>
          ))}
        </div>
      </PageHero>

      {/* Index list. data-t = filter tags, data-c = colour of the floating preview */}
      <section className="idx">
        {PROJECTS.map((p) => (
          <a key={p.id} className="rw rv" href={`#case-${p.id}`} data-t={p.tags.join(' ')} data-c={grad(p.colors)} data-img={p.cover}>
            <i>0{p.id}</i>
            <h3>{p.title.join(' ')}</h3>
            <span>{p.area}</span>
            <em>{p.year}</em>
          </a>
        ))}
      </section>

      {/* Stacked cards: each one sticks and shrinks as the next slides over it (first 3 projects) */}
      <section className="stack">
        {PROJECTS.slice(0, 3).map((p, i) => (
          <div key={p.id} className="sk" style={{ '--i': i, background: p.colors[0] }}>
            <div>
              <small className="label">Case study 0{p.id}</small>
              <h3>{p.title.join(' ')}</h3>
              <p>Short story of the problem, the process and the outcome.</p>
              <Pill href={`#case-${p.id}`}>Read more →</Pill>
            </div>
            <div className="vis" style={{ backgroundImage: `url(${p.cover})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          </div>
        ))}
      </section>

      <HorizontalGallery label="Built for fun">
        {PROJECT_IMAGES.map(({ src, colors }, i) => <PhotoCard key={src} n={`0${i + 1}`} label="" src={src} colors={colors} />)}
      </HorizontalGallery>

      <NextLink to="#contact-me" title="Contact →" />
    </div>
  )
}

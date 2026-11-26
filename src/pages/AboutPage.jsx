import { SITE } from '../data/site'
import PageHero from '../components/ui/PageHero'
import ScrubText from '../components/ui/ScrubText'
import Stat from '../components/ui/Stat'
import TimelineSection, { TimelineItem } from '../components/ui/TimelineSection'
import HorizontalGallery, { PhotoCard } from '../components/ui/HorizontalGallery'
import NextLink from '../components/ui/NextLink'

// ---- Edit your About content here ------------------------------------
const INTRO = 'Product designer, part-time engineer, full-time curious. Based in the city, working with teams that build AI products.'
const BIO = 'I start with research and end in code. I care about the small details that make software feel calm, fast and human, and I use AI tools to move quicker without letting the quality slip.'
const STATS = [ // [number, suffix, label]
  [6, '+', 'Years designing'],
  [20, '+', 'Products shipped'],
  [3, '', 'Cities lived in'],
  [100, '%', 'Curiosity'],
]
const JOBS = [ // [dates, title, description]
  ['2025 — Now', 'Product Designer', `${SITE.company}. Designing AI products end to end, from research to production-ready components.`],
  ['2023 — 2025', 'Founding Designer', 'Company name. Built the first product and its design system from zero.'],
  ['2021 — 2023', 'Master’s in Design', 'University name. Where design took over from engineering.'],
  ['2017 — 2021', 'B.S. Computer Science', 'University name. Learned to build before learning to design.'],
]
const SKILLS_ROW_1 = 'Design systems • UX research • Prototyping • Front-end • AI products •' // solid text row
const SKILLS_ROW_2 = 'Figma • Claude Code • Cursor • Research • Motion • Strategy •'            // outlined row, runs the other way
const PHOTOS = [ // "Off the clock" cards: [label, [colorTop, colorBottom]]
  ['Reading', ['#cfd8ee', '#aab6d8']],
  ['Sketching', ['#e3d6c8', '#cdb69c']],
  ['Photography', ['#d3d3cf', '#8d8d89']],
  ['Badminton', ['#cfe0d3', '#9bbfa6']],
  ['Crochet', ['#e0cfe0', '#bf9bbf']],
]

/**
 * AboutPage – route #about-me. Sections:
 *  hero (portrait follows mouse) → scrubbing bio → counting stats → timeline →
 *  two running skill rows → pinned horizontal "Off the clock" gallery → next-page link.
 * Portrait image = /public/me.png.
 */
export default function AboutPage() {
  return (
    <div className="view" id="v-about">
      <PageHero orb label="About" first="About" second="Me" lead={INTRO} />

      <section className="ssec"><ScrubText>{BIO}</ScrubText></section>

      <section className="stats">
        {STATS.map(([value, suffix, label], i) => (
          <Stat key={label} value={value} suffix={suffix || undefined} label={label} delay={i ? `.${i}s` : undefined} />
        ))}
      </section>

      <TimelineSection title={<>Where<br />I’ve<br />worked</>}>
        {JOBS.map(([when, title, text]) => <TimelineItem key={title} when={when} title={title} text={text} />)}
      </TimelineSection>

      {/* Two endless rows; the text is repeated twice so the loop is seamless */}
      <div className="skills">
        <div className="mrow"><span>{SKILLS_ROW_1}</span><span>{SKILLS_ROW_1}</span></div>
        <div className="mrow rev"><span>{SKILLS_ROW_2}</span><span>{SKILLS_ROW_2}</span></div>
      </div>

      <HorizontalGallery label="Off the clock">
        {PHOTOS.map(([label, colors], i) => <PhotoCard key={label} n={`0${i + 1}`} label={label} colors={colors} />)}
      </HorizontalGallery>

      <NextLink to="#works" title="Work →" />
    </div>
  )
}

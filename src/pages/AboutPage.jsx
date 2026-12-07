import { SITE } from '../data/site'
import { PROJECTS } from '../data/projects'
import PageHero from '../components/ui/PageHero'
import ScrubText from '../components/ui/ScrubText'
import Stat from '../components/ui/Stat'
import TimelineSection, { TimelineItem } from '../components/ui/TimelineSection'
import HorizontalGallery, { PhotoCard } from '../components/ui/HorizontalGallery'
import NextLink from '../components/ui/NextLink'

// ---- Edit your About content here ------------------------------------
const INTRO = 'Web developer, creative thinker, and full-time learner. Based in Cairo, building modern websites and digital experiences from concept to launch.'
const BIO = 'I turn ideas into complete websites, from the first concept to the final line of code. I focus on the details that make every experience feel smooth, fast, and intuitive, using modern technologies and AI tools to work smarter without compromising quality.'
const STATS = [ // [number, suffix, label]
  [1, '+', 'Years experience'],
  [5, '+', 'Projects shipped'],
  [4, '+', 'WEBSITE CATEGORIES'],
  [100, '+', 'Creativity'],
]
const JOBS = [
['2026 — Present', 'Freelance Web Developer', 'Started my freelance journey, building websites and digital experiences for clients.'],
['Jan 2026 — Present', 'Front-End Developer', 'Mavero Agency. Started my first professional role, developing modern and responsive web experiences.'],
['2025', 'NTI Web Development Scholarship', 'Completed professional training at the National Telecommunication Institute (NTI), focusing on modern web development.'],
['2024 — Present', 'Computer Science Student', 'Faculty of Computers and Artificial Intelligence, Cairo University. Started my journey in programming and software development.'],
];
const SKILLS_ROW_1 = ' • web development • ui/ux • Front-end • AI •' // solid text row
const SKILLS_ROW_2 = 'Figma • React • UI Development  • Creative •'            // outlined row, runs the other way
const PROJECT_IMAGES = PROJECTS.flatMap(p =>
  p.images.map(img => ({ src: img.src, label: img.label || '' }))
)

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

      <HorizontalGallery label="Recent work">
        {PROJECT_IMAGES.map(({ src, label }, i) => <PhotoCard key={src} n={String(i + 1).padStart(2, '0')} label={label} src={src} />)}
      </HorizontalGallery>

      <NextLink to="#works" title="Work →" />
    </div>
  )
}

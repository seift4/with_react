import { SITE, HERO, STATEMENT } from '../data/site'
import { PROJECTS, FILTERS } from '../data/projects'
import Pill from '../components/ui/Pill'
import Logo from '../components/layout/Logo'

// ---- Text you may want to edit on the home page ---------------------
const WORK_INTRO = 'Product design for a healthcare AI startup, a B2B marketplace and a luxury resale app, plus a hackathon brand and the things I code for fun. Use the filters above to see them by role.'
const BIO_LEFT = 'I study Computer Science at Cairo University, where I combine my passion for design and development. I work with modern technologies to design and build websites, turning ideas into real digital experiences while staying hands-on with the code.'
const BIO_RIGHT = 'When I’m not coding, I’m exploring new technologies, improving my skills, working on creative projects, or learning something new.'
const countFor = (key) => (key === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.tags.includes(key)).length)

/**
 * HomePage – the landing page (#top). Sections, in order:
 *  1. HERO       – brand, nav, giant "Product Designer" headline
 *  2. STATEMENT  – paragraph that turns grey → black while you scroll
 *  3. WORK       – pinned section: filters + cards that slide sideways as you scroll
 *  4. MARQUEE    – scrolling strip of skills (text filled in by the engine from data/site.js)
 *  5. ABOUT      – "Hi, I'm Seif." with your portrait + short bio
 *  6. CONTACT    – "Let's Connect!" teaser
 * Layout/animation CSS: styles/ → HOME sections.  Scroll logic: engine → HOME.
 */
export default function HomePage() {
  return (
    <div className="view on" id="v-home">
      {/* 1. HERO ---------------------------------------------------- */}
      <section className="hero" id="top">
        <div className="top">
          <Logo className="brand" />
          <nav>
            <a href="#home">Home</a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <button className="mot" id="mot" aria-label="Toggle motion">Motion <i></i></button>
          </nav>
          <button className="menu-btn" aria-label="Open menu">Menu</button>
        </div>
        <h1 className="big"><span className="l">{HERO.line1}</span><span className="r">{HERO.line2}</span></h1>
        <div className="foot"><div>{SITE.role} at {SITE.company}<br />{SITE.city}</div><a href="#intro">Scroll ↓</a></div>
      </section>

      {/* 2. STATEMENT (words are split & coloured by the engine) ------ */}
      <section className="statement" id="intro">
        <div className="stick">
          <p id="stmt">{STATEMENT}</p>
          <div className="sline"><i></i></div>
        </div>
      </section>

      {/* 3. SELECTED WORK (pinned, horizontal scroll) ------------------ */}
      <section className="work" id="work">
        <div className="pin">
          <div className="bar">
            <div className="t label">Selected work</div>
            {/* Filter buttons – labels come from data/projects.js → FILTERS */}
            <div className="filters" role="group" aria-label="Filter work">
              {FILTERS.map((f) => (
                <button key={f.key} className={`pill${f.key === 'all' ? ' on' : ''}`} data-f={f.key}>
                  {f.label} <sup>{countFor(f.key)}</sup>
                </button>
              ))}
            </div>
            <div className="count label"><span className="ov"><b id="cnt">01</b></span> / <span id="tot">05</span></div>
          </div>

          <div className="track">
            <div className="intro">
              <h2>Selected<br />work</h2>
              <div className="rv" style={{ margin: '-20px 0 44px' }}><Pill href="#works">View all work →</Pill></div>
              <p>{WORK_INTRO}</p>
              <a className="label" href="#work">Keep scrolling →</a>
            </div>

            {/* One card per project – content comes from data/projects.js */}
            {PROJECTS.map((p) => (
              <article className="card" data-t={p.tags.join(' ')} key={p.id}>
                <h3>
                  <small>0{p.id}</small>{p.title.join(' ')}
                  {p.status === 'In progress' && <> <span className="tag">In progress</span></>}
                </h3>
                <div className="shot" style={{ backgroundImage: `url(${p.cover})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div className="meta">{p.cardRole}</div>
                <div className="row">
                  <p>{p.cardDesc}</p>
                  <div>
                    {p.result && <div className="res">{p.result}</div>}
                    <a className="pill" href={`#case-${p.id}`}>{p.cta} →</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="prog"><i></i></div>
        </div>
      </section>

      {/* 4. MARQUEE – the engine fills it with MARQUEE_TEXT from data/site.js */}
      <div className="marq" aria-hidden="true"></div>

      {/* 5. ABOUT TEASER ------------------------------------------------ */}
      <section className="about" id="about">
        <div className="label">About</div>
        <div className="hi">
          <span className="a">Hi, I’m</span>
          {/* Portrait = /public/me.png (see styles → --me). Replace that file to change the photo. */}
          <div className="portrait" role="img" aria-label="Portrait"></div>
          <span className="b">{SITE.firstName}.</span>
          <a className="pill go rv" href="#about-me">Full story →</a>
        </div>
        <p className="hint">Move your cursor. I follow.</p>
        <div className="bio">
          <p className="l">{BIO_LEFT}</p>
          <div className="r">
            <p>{BIO_RIGHT}</p>
            <Pill href={`mailto:${SITE.email}`}>Email ↗</Pill>
            <Pill href={SITE.linkedinUrl}>LinkedIn ↗</Pill>
          </div>
        </div>
      </section>

      {/* 6. CONTACT TEASER ------------------------------------------------ */}
      <section className="contact" id="contact">
        <div className="top">
          <Logo className="brand" />
          <a className="label" href="#top">Back to top ↑</a>
        </div>
        <h2 className="big"><span className="l">Let’s</span><span className="r">Connect!</span></h2>
        <div>
          <div className="list">
            <div><span className="label">Email</span><span>{SITE.email}</span><button className="pill" id="copy">Copy</button></div>
            <div><span className="label">LinkedIn</span><span>{SITE.linkedin}</span><a className="pill" href={SITE.linkedinUrl}>Open ↗</a></div>
            <div><span className="label">WhatsApp</span><span>{SITE.whatsapp}</span><a className="pill" href={SITE.whatsappUrl}>Open ↗</a></div>
          </div>
          <Pill href="#contact-me" style={{ marginTop: '28px' }}>Open contact page →</Pill>
          <div className="legal"><span>{SITE.city}</span><span>© {SITE.year}</span></div>
        </div>
      </section>
    </div>
  )
}

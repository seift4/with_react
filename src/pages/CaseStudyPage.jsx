import { useState, useLayoutEffect } from 'react'
import { flushSync } from 'react-dom'
import { PROJECTS, STEPS } from '../data/projects'
import PageHero from '../components/ui/PageHero'
import ScrubText from '../components/ui/ScrubText'
import ImageFrame from '../components/ui/ImageFrame'
import DeviceShot from '../components/ui/DeviceShot'
import Pill from '../components/ui/Pill'
import HorizontalGallery, { PhotoCard } from '../components/ui/HorizontalGallery'
import NextLink from '../components/ui/NextLink'

/** Navigation buttons component - used at top and bottom */
function CaseNavigation({ p }) {
  return (
    <div className="cnav">
      <Pill href="#works" className="nav-back">← Back to all work</Pill>
      {p.website && (
        <a href={p.website} target="_blank" rel="noopener noreferrer" className="pill nav-visit">
          Visit website →
        </a>
      )}
    </div>
  )
}

/** Image Gallery component for project screenshots */
function ProjectGallery({ images, colors }) {
  return (
    <section className="pgallery">
      <div className="label rv" style={{ marginBottom: '4vh' }}>Project screens</div>
      <HorizontalGallery>
        {images.map((img, i) => (
          <PhotoCard key={img.src} n={String(i + 1).padStart(2, '0')} label={img.label} src={img.src} colors={img.colors || colors} />
        ))}
      </HorizontalGallery>
    </section>
  )
}

/** The content of ONE case study. All text comes from data/projects.js. */
function CaseContent({ p }) {
  const next = PROJECTS[p.id % PROJECTS.length] // the project after this one (wraps around)
  return (
    <>
      {/* 1. Title, summary */}
      <PageHero short label={`Case study 0${p.id} · ${p.year}`} first={p.title[0]} second={p.title[1]} lead={p.summary} />

      {/* Navigation buttons under title */}
      <CaseNavigation p={p} />

      {/* 2. Large Project Image */}
      <div className="large-project-image">
        <div className="cimg cimg-cover">
          <ImageFrame className="cfr-cover" label="Project cover" src={p.cover} colors={p.colors}>
            {p.mockup && <DeviceShot p={p} className="dshot-cover" />}
          </ImageFrame>
        </div>
      </div>

      {/* 3. Quick facts */}
      <section className="cmeta">
        <div className="rv"><small>Role</small>{p.role}</div>
        <div className="rv" style={{ '--d': '.1s' }}><small>Team</small>{p.team}</div>
        <div className="rv" style={{ '--d': '.2s' }}><small>Platform</small>{p.platform}</div>
        <div className="rv" style={{ '--d': '.3s' }}><small>Status</small>{p.status}</div>
      </section>

      {/* 4. Overview (grey → black while scrolling) */}
      <section className="ssec">
        <div className="label rv" style={{ marginBottom: '4vh' }}>Overview</div>
        <ScrubText>{p.overview}</ScrubText>
      </section>

      {/* 5. Project Gallery - multiple screens */}
      {p.images && p.images.length > 0 && <ProjectGallery images={p.images} colors={p.colors} />}

      {/* Navigation buttons again at the end */}
      <CaseNavigation p={p} />

      {/* Next project link */}
      <NextLink to={`#case-${next.id}`} label="Next project" title={`${next.title.join(' ')} →`} />
    </>
  )
}

/**
 * CaseStudyPage – routes #case-1 … #case-5. ONE empty container (#v-case) that shows
 * whichever project is requested. The engine router calls window.__setCase(n) when the
 * URL changes; `key` forces a brand-new copy each time so the scroll animations restart.
 */
export default function CaseStudyPage() {
  const [state, setState] = useState({ id: 0, n: 0 })
  useLayoutEffect(() => {
    // flushSync = render immediately, so the engine can attach animations right after.
    window.__setCase = (id) => flushSync(() => setState((s) => ({ id, n: s.n + 1 })))
  }, [])
  const p = PROJECTS[state.id - 1]
  return <div className="view" id="v-case">{p && <div key={state.n}><CaseContent p={p} /></div>}</div>
}
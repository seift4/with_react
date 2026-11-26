/**
 * HorizontalGallery – a section that PINS to the screen while you scroll down, and
 * moves its cards sideways. Children = cards (<PhotoCard/> or process steps).
 * Used by About ("Off the clock"), Work ("Built for fun") and case studies ("Process").
 */
export default function HorizontalGallery({ label, children }) {
  return (
    <section className="hs">
      <div className="hs-in">
        <div className="label rv">{label}</div>
        <div className="hs-track">{children}</div>
      </div>
    </section>
  )
}

/** PhotoCard – a tall coloured card with a big number + label (placeholder for photos). */
// في src/components/ui/HorizontalGallery.jsx
export function PhotoCard({ n, label, colors, src }) {
  // src هو المسار مثل "/P-1-1.png"
  return (
    <div className="pc" style={{ backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <b>{n}</b>
      <span className="pc-label">{label}</span>
    </div>
  )
}

/** StepCard – one step of a case study's Process scroller. */
export function StepCard({ n, title, text }) {
  return (
    <div className="stepc">
      <b>{n}</b>
      <div><h3>{title}</h3><p>{text}</p></div>
    </div>
  )
}

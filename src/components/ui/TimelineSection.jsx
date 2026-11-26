/**
 * TimelineSection – sticky heading on the left + a vertical timeline on the right.
 * The black line fills as you scroll. Children = <TimelineItem/> elements.
 * Used by About ("Where I've worked") and every case study ("What I learned").
 */
export default function TimelineSection({ title, children }) {
  return (
    <section className="tl-sec">
      <div className="tl-head"><h2>{title}</h2></div>
      <div className="tl">
        <i className="tl-fill"></i>
        {children}
      </div>
    </section>
  )
}

/** TimelineItem – one entry in the timeline (small label, title, text). */
export function TimelineItem({ when, title, text }) {
  return (
    <div className="tli rv">
      <small>{when}</small>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

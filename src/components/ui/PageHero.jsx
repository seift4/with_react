/**
 * PageHero – the big opening block of every inner page:
 * small label, giant two-line title (letters animate in), optional intro paragraph.
 * Props: label, first, second (the two title words), lead (paragraph), orb (About portrait),
 *        short (smaller height, used by case studies), children (extra content, e.g. filter buttons).
 */
export default function PageHero({ label, first, second, lead, orb, short, children }) {
  return (
    <section className={`ph${short ? ' short' : ''}`}>
      {orb && <div className="orb" id="orb"></div>}
      <div className="label rv">{label}</div>
      <h1 className="big"><span className="l">{first}</span><span className="r">{second}</span></h1>
      {lead && <p className="lead rv">{lead}</p>}
      {children}
    </section>
  )
}

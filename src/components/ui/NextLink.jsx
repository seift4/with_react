/** NextLink – the giant "Next →" link at the bottom of every inner page (fills black on hover). */
export default function NextLink({ to, title, label = 'Next' }) {
  return (
    <a className="next" href={to}>
      <span className="label">{label}</span>
      <span className="big2">{title}</span>
    </a>
  )
}

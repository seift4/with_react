/**
 * Stat – one big number that counts up from 0 when it scrolls into view.
 * Props: value (number), suffix ('%', '+', 'x'...), label, delay (e.g. '.1s' for staggering).
 */
export default function Stat({ value, suffix, label, delay }) {
  return (
    <div className="stat rv" style={delay ? { '--d': delay } : undefined}>
      <b data-count={value} data-suf={suffix}>0</b>
      <span>{label}</span>
    </div>
  )
}

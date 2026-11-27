/**
 * Logo – the Seif Tarek mark. Two images stacked; CSS shows the black one on light
 * pages and the white one on dark pages (see styles.css → .logo).
 * variant="blend" is for the fixed header (mix-blend-mode:difference) which inverts
 * the white mark by itself, so there the white image is always used.
 */
export default function Logo({ className = '', variant = '' }) {
  const v = variant === 'blend' ? ' logo-blend' : ''
  return (
    <a href="#home" className={`logo${v}${className ? ' ' + className : ''}`} aria-label="Seif Tarek" role="img" style={{ textDecoration: 'none', color: 'inherit', display: 'inline-flex' }}>
      <img className="logo-b" src="/Black.png" alt="" />
      <img className="logo-w" src="/White.png" alt="" />
    </a>
  )
}

/**
 * Pill – the rounded outline button/link used everywhere (fills with black on hover).
 * Props: href, className (extra classes), style, children.
 */
export default function Pill({ href, className = '', style, children }) {
  return <a className={`pill${className ? ' ' + className : ''}`} href={href} style={style}>{children}</a>
}

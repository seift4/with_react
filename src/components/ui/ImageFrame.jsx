/**
 * ImageFrame – a framed image that is revealed (wipes open) when scrolled into view and
 * moves slightly slower than the page (parallax).
 */
export default function ImageFrame({ label, colors, src, className = '', children }) {
  const style = children
    ? { background: 'transparent' }
    : src
    ? { backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: colors[0] }
    : { background: `linear-gradient(135deg,${colors[0]},${colors[1]})` }

  return (
    <div className={`cfr rv ${className}`}>
      <div className="cim" data-par=".12" style={style}>
        {children || (!src && <span>{label}</span>)}
      </div>
    </div>
  )
}

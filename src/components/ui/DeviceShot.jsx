/**
 * DeviceShot – the project's tablet (landscape) + phone mockups, two separate transparent
 * images with no background. The phone rests over the tablet's right edge.
 * Images live in /public/mockups/<id>-laptop.webp (tablet) and <id>-phone.webp.
 */
export default function DeviceShot({ p, className = '', style }) {
  return (
    <div className={`dshot ${className}`} style={style}>
      <div className="dshot-stage">
        <img className="dshot-laptop" src={p.mockup.laptop} alt={`${p.title.join(' ')} on tablet`} loading="lazy" decoding="async" />
        <img className="dshot-phone" src={p.mockup.phone} alt={`${p.title.join(' ')} on phone`} loading="lazy" decoding="async" />
      </div>
    </div>
  )
}

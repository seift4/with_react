/**
 * Backdrop – things that sit behind/above every page.
 *  #smoke : canvas where the animated smoke is drawn (engine → "SMOKE CANVAS")
 *  #dot   : the small custom cursor dot (the bigger ring is created by the engine)
 *  <svg>  : hidden filter, kept for the portrait hover effect
 * You will rarely need to edit this file.
 */
export default function Backdrop() {
  return (
    <>
      <canvas id="smoke"></canvas>
      <div id="dot"></div>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="dev">
          <feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap id="disp" in="SourceGraphic" in2="n" scale="0" />
        </filter>
      </svg>
    </>
  )
}

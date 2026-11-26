/**
 * PageCurtain – two helper layers:
 *  #pt : the dark curtain with the page name that slides up when you change pages
 *  #pv : the floating preview image that follows your cursor on the Work page rows
 */
export default function PageCurtain() {
  return (
    <>
      <div id="pt"><span></span></div>
      <div className="pv" id="pv"></div>
    </>
  )
}

/**
 * MobileMenu – full-screen menu that opens on phones (the "Menu" button in the hero / header).
 * Edit the links here if you add a page. Open/close logic: engine → "MOBILE MENU".
 */
export default function MobileMenu() {
  return (
    <div id="menu" aria-hidden="true">
      <button className="menu-x" id="menuX">Close ✕</button>
      <div className="mlinks">
        <a href="#top">Home</a>
        <a href="#works">Work</a>
        <a href="#about-me">About</a>
        <a href="#contact-me">Contact</a>
      </div>
      <button className="mot" id="mot3">Motion <i></i></button>
    </div>
  )
}

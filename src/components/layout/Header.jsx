import Logo from './Logo'

/**
 * Header – the fixed top bar that appears on the INNER pages (About / Work / Contact / case studies).
 * On the home page it stays hidden (the home hero has its own nav).
 * Edit the nav links here. On phones the nav is replaced by the "Menu" button (see MobileMenu).
 */
export default function Header() {
  return (
    <header className="site">
      <Logo variant="blend" className="logo" />
      <nav>
        <a href="#home">home</a>
        <a href="#works">Work</a>
        <a href="#about-me">About</a>
        <a href="#contact-me">Contact</a>
        <button className="mot" id="mot2" aria-label="Toggle motion">Motion <i></i></button>
      </nav>
      <button className="menu-btn" aria-label="Open menu">Menu</button>
    </header>
  )
}

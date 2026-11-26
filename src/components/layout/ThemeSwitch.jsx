/** ThemeSwitch – the round light/dark switch fixed at the bottom-right. Logic: engine → "THEME SWITCH". */
export default function ThemeSwitch() {
  return (
    <button className="sw" id="theme" aria-label="Toggle light and dark theme">
      <i className="sw-icon"></i>
    </button>
  )
}

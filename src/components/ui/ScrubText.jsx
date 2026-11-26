/** ScrubText – big paragraph that turns from grey to black word-by-word while you scroll. */
export default function ScrubText({ children }) {
  return <p className="huge scrub">{children}</p>
}

import { SITE } from '../data/site'
import PageHero from '../components/ui/PageHero'
import NextLink from '../components/ui/NextLink'

const TOPICS = ['Building websites', 'Research', 'Collaboration', 'Just hi'] // selectable chips above the form

/** One floating-label input (label moves up when you type). */
function Field({ id, label, type, textarea }) {
  return (
    <div className="fld">
      {textarea
        ? <textarea id={id} rows="3" placeholder=" "></textarea>
        : <input id={id} type={type} placeholder=" " autoComplete="off" />}
      <label htmlFor={id}>{label}</label>
    </div>
  )
}

/**
 * ContactPage – route #contact-me.
 *  Left: availability badge + info rows (live clock, email with Copy, LinkedIn, location).
 *  Right: topic chips + form. The form is front-end only – it shows "Sent ✓" but sends nothing
 *  (connect it to Formspree / your backend inside engine → "CONTACT").
 */
export default function ContactPage() {
  return (
    <div className="view" id="v-contact">
      <PageHero label="Contact" first="Let’s" second="Talk." />

      <section className="cgrid">
        <div className="cinfo">
          <span className="avail rv">Available for new work</span>
          <dl className="rv" style={{ marginTop: '6vh' }}>
            <div><dt className="label">Local time</dt><dd id="clock">--:--:--</dd></div>
            <div><dt className="label">Email</dt><dd>{SITE.email} <button className="pill cp" style={{ padding: '8px 16px', marginLeft: '12px' }}>Copy</button></dd></div>
            <div><dt className="label">LinkedIn</dt><dd><a href={SITE.linkedinUrl}>{SITE.linkedin} ↗</a></dd></div>
            <div><dt className="label">WhatsApp</dt><dd><a href={SITE.whatsappUrl}>{SITE.whatsapp} ↗</a></dd></div>
            <div><dt className="label">Location</dt><dd>{SITE.city}</dd></div>
          </dl>
        </div>

        <form id="cform" className="rv">
          <div className="chips">
            {TOPICS.map((t) => <button key={t} type="button" className="pill">{t}</button>)}
          </div>
          <Field id="f1" label="Your name" />
          <Field id="f2" label="Your email" type="email" />
          <Field id="f3" label="Tell me about your project" textarea />
          <button className="pill send" type="submit"><span>Send message →</span></button>
        </form>
      </section>

      <NextLink to="#about-me" title="About →" />
    </div>
  )
}

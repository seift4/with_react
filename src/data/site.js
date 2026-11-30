// =====================================================================
//  SITE DETAILS  –  edit your personal info here (used all over the site)
// =====================================================================
export const SITE = {
  firstName: 'Seif',
  lastName: 'Tarek',
  name: 'Seif Tarek',          // loader screen, browser tab title
  role: 'web developer',
  company: ' ',          // "Right now I'm building AI products at ..."
  city: 'Cairo',
  email: 'seift4685@gmail.com',    // shown on Contact + used by the "Copy" buttons
  linkedin: 'linkedin.com/in/SeifTarek', // shown on Contact page
  linkedinUrl: 'https://www.linkedin.com/in/seiftarekismail/',            // put your real LinkedIn URL here
  whatsapp: '+20 102 083 8055', // shown on Contact page
  whatsappUrl: 'https://wa.me/201020838055',            // put your real WhatsApp URL here
  timeZone: 'Africa/Cairo',// live clock on the Contact page
  timeLabel: 'EET',
  year: '2026',                // © year in the footer
}

// Hero headline (the two big words on the home page)
export const HERO = { line1: 'Creative', line2: ' Coder' }

// Grey → black scrolling statement on the home page
export const STATEMENT = `I build complete websites from design to launch, turning ideas into modern, responsive, and fully functional digital experiences with great attention to detail${SITE.company.trim() ? ' ' + SITE.company.trim() : ''}.`

// Words that scroll across the home-page marquee strip
export const MARQUEE_TEXT = 'web development •  ui/ux design • Frontend development • problem solving •'

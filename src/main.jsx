import { createRoot } from 'react-dom/client'
import './styles/styles.css'
import App from './App'

// StrictMode is intentionally OFF: the animation engine attaches DOM listeners exactly once.
createRoot(document.getElementById('root')).render(<App />)

// Content protection: images can't be dragged out of the page (text selection is switched off in styles.css)
document.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault() })

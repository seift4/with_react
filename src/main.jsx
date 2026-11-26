import { createRoot } from 'react-dom/client'
import './styles/styles.css'
import App from './App'

// StrictMode is intentionally OFF: the animation engine attaches DOM listeners exactly once.
createRoot(document.getElementById('root')).render(<App />)

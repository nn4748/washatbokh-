import '@fontsource-variable/alexandria/index.css'
import '@fontsource-variable/readex-pro/index.css'
import '@fontsource-variable/fraunces/full.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

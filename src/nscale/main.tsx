import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { NScalePage } from './NScalePage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NScalePage />
  </StrictMode>,
)

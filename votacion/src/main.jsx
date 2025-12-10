import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CreateElection from './pages/CreateElection.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CreateElection/>
  </StrictMode>,
)

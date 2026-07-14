import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'


import {ModuleContextProvider} from "./components/context/modules_context.tsx"
createRoot(document.getElementById('root')!).render(
  <StrictMode>
        <ModuleContextProvider>
      <App />
    </ModuleContextProvider>
  </StrictMode>,
)

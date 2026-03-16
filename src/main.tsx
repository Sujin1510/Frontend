import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import AuthService from './Feature/Auth/AuthService.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StrictMode>
      <AuthService>
        <App />
      </AuthService>
    </StrictMode>
  </BrowserRouter>,
)

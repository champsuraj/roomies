import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="650653961829-1dnsohdu3l0vtpmc0mho3dkm92lk88hc.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>; 
  </StrictMode>,
)

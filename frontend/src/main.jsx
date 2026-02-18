import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './hooks/useTheme'
import './index.css'

// Get Clerk publishable key from environment variable
// Only enable Clerk if the key is present (optional integration)
const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        {CLERK_PUBLISHABLE_KEY ? (
          <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
            <AuthProvider>
              <App />
            </AuthProvider>
          </ClerkProvider>
        ) : (
          <AuthProvider>
            <App />
          </AuthProvider>
        )}
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

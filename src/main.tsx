import React from 'react'
import ReactDOM from 'react-dom/client'
import { ClerkProvider } from '@clerk/clerk-react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { HelmetProvider } from 'react-helmet-async'

import './i18n'
import './styles/globals.css'

import App from './App'
import { ThemeProvider } from './contexts/ThemeContext'
import { AppProvider } from './contexts/AppContext'
import { env } from './config/env'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:          1000 * 60 * 5,
      gcTime:             1000 * 60 * 30,
      retry:              2,
      refetchOnWindowFocus: false,
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <ClerkProvider publishableKey={env.clerkPublishableKey}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <ThemeProvider>
              <AppProvider>
                <App />
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 3500,
                    style: {
                      fontFamily:   'var(--font-body)',
                      fontSize:     '14px',
                      background:   'var(--bg-card)',
                      color:        'var(--text-primary)',
                      borderRadius: '14px',
                      boxShadow:    'var(--shadow-xl)',
                      border:       '1px solid var(--border)',
                      padding:      '12px 16px',
                    },
                    success: {
                      iconTheme: { primary: '#27AE60', secondary: 'white' },
                    },
                    error: {
                      iconTheme: { primary: '#E74C3C', secondary: 'white' },
                    },
                  }}
                />
              </AppProvider>
            </ThemeProvider>
          </BrowserRouter>
        </QueryClientProvider>
      </ClerkProvider>
    </HelmetProvider>
  </React.StrictMode>
)
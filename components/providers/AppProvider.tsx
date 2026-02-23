'use client'

import { ReactNode, useSyncExternalStore } from 'react'
import { ClerkProvider } from '@clerk/nextjs'
import { Toaster } from 'react-hot-toast'
import { PWAProvider } from './PWAProvider'

interface AppProviderProps {
  children: ReactNode
}

function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
}

export function AppProvider({ children }: AppProviderProps) {
  const hydrated = useHydrated()

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: '#6366f1',
          colorBackground: '#1e293b',
          colorInputBackground: '#0f172a',
          colorText: '#f1f5f9',
          colorTextSecondary: '#94a3b8',
          borderRadius: '12px',
          fontFamily: 'Inter, sans-serif',
        },
        elements: {
          formButtonPrimary: 'gradient-bg',
          card: 'bg-slate-800 border border-slate-700',
        }
      }}
    >
      <PWAProvider>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#f1f5f9',
              border: '1px solid rgba(255,255,255,0.1)',
            },
          }}
        />
      </PWAProvider>
    </ClerkProvider>
  )
}

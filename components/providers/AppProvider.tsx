'use client'

import { ReactNode, useEffect, useState } from 'react'
import { ClerkProvider } from '@clerk/nextjs'
import { Toaster } from 'react-hot-toast'

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[#6366f1] border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: '#6366f1',
          colorBackground: '#1a1a24',
          colorInputBackground: '#12121a',
          colorText: '#f5f5f7',
          colorTextSecondary: '#a1a1aa',
          borderRadius: '8px',
          fontFamily: 'Inter, sans-serif',
        },
        elements: {
          formButtonPrimary: 'gradient-bg',
          card: 'bg-[#1a1a24] border border-[rgba(255,255,255,0.08)]',
        }
      }}
    >
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1a1a24',
            color: '#f5f5f7',
            border: '1px solid rgba(255,255,255,0.08)',
          },
        }}
      />
    </ClerkProvider>
  )
}

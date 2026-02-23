'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { SignOutButton, UserButton, useUser } from '@clerk/nextjs'
import { 
  IoBookOutline, 
  IoHomeOutline, 
  IoPersonOutline,
  IoSearchOutline,
  IoMenuOutline,
  IoMoonOutline,
  IoSunnyOutline,
  IoLogOutOutline,
  IoClose
} from 'react-icons/io5'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: IoHomeOutline },
  { href: '/dashboard/books', label: 'Library', icon: IoBookOutline },
  { href: '/profile', label: 'Profile', icon: IoPersonOutline },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { user } = useUser()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar — drawer on mobile, persistent on lg+ */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 lg:w-72
          bg-slate-900/95 backdrop-blur-xl border-r border-slate-800/50
          z-50 flex flex-col
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:shrink-0
        `}
      >
        <div className="flex flex-col h-full p-4 lg:p-5 overflow-y-auto">
          {/* Logo + Close (mobile) */}
          <div className="flex items-center justify-between mb-8 lg:mb-10">
            <Link href="/dashboard" className="flex items-center gap-3 group" onClick={() => setSidebarOpen(false)}>
              <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform shrink-0">
                <IoBookOutline className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
              </div>
              <span className="text-lg lg:text-xl font-bold text-slate-100">BookVerse</span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
              aria-label="Close menu"
            >
              <IoClose className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${isActive 
                      ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* User Section */}
          <div className="pt-4 border-t border-slate-800/50 mt-4">
            <div className="flex items-center gap-3 mb-3 p-3 rounded-xl bg-slate-800/30">
              {user?.imageUrl ? (
                <div className="w-9 h-9 rounded-full ring-2 ring-indigo-500/30 shrink-0 overflow-hidden">
                  <Image 
                    src={user.imageUrl} 
                    alt={user.fullName || 'User'}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center shrink-0">
                  <span className="text-white font-medium text-sm">
                    {user?.firstName?.[0] || 'U'}
                  </span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">
                  {user?.fullName || 'Reader'}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {user?.emailAddresses[0]?.emailAddress}
                </p>
              </div>
            </div>
            <SignOutButton>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
                <IoLogOutOutline className="w-5 h-5 shrink-0" />
                <span>Sign Out</span>
              </button>
            </SignOutButton>
          </div>
        </div>
      </aside>

      {/* Main Content — offset on lg to account for sidebar */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 glass border-b border-slate-800/50">
          <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 gap-3">
            {/* Hamburger */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors shrink-0"
              aria-label="Open menu"
            >
              <IoMenuOutline className="w-6 h-6" />
            </button>

            {/* Search Bar — desktop */}
            <div className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search books..."
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                />
              </div>
            </div>

            {/* Mobile: BookVerse title in middle */}
            <span className="md:hidden flex-1 text-center text-base font-bold text-slate-100">BookVerse</span>

            <div className="flex items-center gap-2 shrink-0">
              {/* Mobile search toggle */}
              <button
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                className="md:hidden p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                aria-label="Search"
              >
                <IoSearchOutline className="w-5 h-5" />
              </button>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                aria-label="Toggle theme"
              >
                {darkMode ? <IoSunnyOutline className="w-5 h-5" /> : <IoMoonOutline className="w-5 h-5" />}
              </button>
              <UserButton 
                appearance={{
                  elements: {
                    avatarBox: 'w-8 h-8 md:w-9 md:h-9'
                  }
                }}
              />
            </div>
          </div>

          {/* Mobile Search — collapsible */}
          <AnimatePresence>
            {mobileSearchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden md:hidden"
              >
                <div className="px-4 pb-3">
                  <div className="relative w-full">
                    <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search books..."
                      autoFocus
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

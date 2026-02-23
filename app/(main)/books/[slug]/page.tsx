'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'
import { useAuth } from '@clerk/nextjs'
import { books } from '@/lib/books'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { HIGHLIGHT_COLORS } from '@/types'
import {
  IoArrowBack,
  IoChevronBack,
  IoChevronForward,
  IoExpandOutline,
  IoContractOutline,
  IoBookmarkOutline,
  IoDownloadOutline,
  IoMoonOutline,
  IoSunnyOutline,
  IoClose,
  IoCheckmark,
  IoAddOutline,
  IoRemoveOutline,
  IoEllipsisHorizontal,
} from 'react-icons/io5'
import toast from 'react-hot-toast'

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

function getInitialScale() {
  if (typeof window === 'undefined') return 1.0
  if (window.innerWidth < 480) return 0.6
  if (window.innerWidth < 768) return 0.8
  return 1.2
}

export default function BookReaderPage() {
  const params = useParams()
  const { userId } = useAuth()
  const slug = params.slug as string
  const book = books.find(b => b.slug === slug)

  const [numPages, setNumPages] = useState<number>(0)
  const [pageNumber, setPageNumber] = useState(1)
  const [scale, setScale] = useState(getInitialScale)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
  const [showHighlightModal, setShowHighlightModal] = useState(false)
  const [selectedText, setSelectedText] = useState('')
  const [selectedColor, setSelectedColor] = useState(HIGHLIGHT_COLORS[0].value)
  const [highlightNote, setHighlightNote] = useState('')
  const [highlights, setHighlights] = useState<any[]>([])
  const [showSidebar, setShowSidebar] = useState(false)
  const [showMobileHighlights, setShowMobileHighlights] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [pageInputValue, setPageInputValue] = useState('')
  const [editingPage, setEditingPage] = useState(false)
  const [isLoadingHighlights, setIsLoadingHighlights] = useState(true)
  const pageInputRef = useRef<HTMLInputElement>(null)

  // Fetch highlights from database
  useEffect(() => {
    async function fetchHighlights() {
      if (!userId || !book) return
      
      try {
        const response = await fetch(`/api/highlights?bookId=${book.slug}`)
        if (response.ok) {
          const data = await response.json()
          setHighlights(data)
        }
      } catch (error) {
        console.error('Error fetching highlights:', error)
      } finally {
        setIsLoadingHighlights(false)
      }
    }
    
    fetchHighlights()
  }, [userId, book])

  useEffect(() => {
    const handleResize = () => {
      setScale(getInitialScale())
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages)
  }

  const handleTextSelection = useCallback(() => {
    const selection = window.getSelection()
    if (selection && selection.toString().trim()) {
      setSelectedText(selection.toString().trim())
      setShowHighlightModal(true)
    }
  }, [])

  const saveHighlight = async () => {
    if (!userId || !book) return

    try {
      const response = await fetch('/api/highlights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookId: book.slug,
          pageNumber,
          text: selectedText,
          color: selectedColor,
          note: highlightNote || null,
        })
      })

      if (response.ok) {
        const newHighlight = await response.json()
        setHighlights([newHighlight, ...highlights])
        toast.success('Highlight saved!')
      } else {
        toast.error('Failed to save highlight')
      }
    } catch (error) {
      console.error('Error saving highlight:', error)
      toast.error('Failed to save highlight')
    }

    setShowHighlightModal(false)
    setSelectedText('')
    setHighlightNote('')
  }

  const deleteHighlight = async (highlightId: string) => {
    try {
      const response = await fetch(`/api/highlights?id=${highlightId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        setHighlights(highlights.filter(h => h.id !== highlightId))
        toast.success('Highlight deleted')
      }
    } catch (error) {
      console.error('Error deleting highlight:', error)
      toast.error('Failed to delete highlight')
    }
  }

  const exportHighlights = () => {
    const content = highlights.map(h => 
      `[Page ${h.pageNumber}] "${h.text}"${h.note ? `\nNote: ${h.note}` : ''}\n`
    ).join('\n')

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${book?.title || 'highlights'}-highlights.txt`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Highlights exported!')
  }

  const goToPrevPage = () => setPageNumber(prev => Math.max(prev - 1, 1))
  const goToNextPage = () => setPageNumber(prev => Math.min(prev + 1, numPages))

  const handlePageInputSubmit = () => {
    const n = parseInt(pageInputValue)
    if (!isNaN(n) && n >= 1 && n <= numPages) {
      setPageNumber(n)
    }
    setEditingPage(false)
    setPageInputValue('')
  }

  const progress = numPages > 0 ? Math.round((pageNumber / numPages) * 100) : 0

  if (!book) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
            <IoBookmarkOutline className="w-8 h-8 text-slate-600" />
          </div>
          <h1 className="text-xl font-bold text-slate-100 mb-4">Book not found</h1>
          <Link href="/dashboard"><Button>← Back to Dashboard</Button></Link>
        </div>
      </div>
    )
  }

  const HighlightsList = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-slate-700/50">
        <h3 className="text-sm font-semibold text-slate-200">Highlights ({highlights.length})</h3>
        <button onClick={() => { setShowMobileHighlights(false); setShowSidebar(false) }}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 transition-colors">
          <IoClose className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {isLoadingHighlights ? (
          <div className="text-center py-8">
            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-slate-500 text-sm">Loading highlights...</p>
          </div>
        ) : highlights.length === 0 ? (
          <div className="text-center py-8">
            <IoBookmarkOutline className="w-10 h-10 text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">Select text in the PDF to create highlights.</p>
          </div>
        ) : (
          highlights.map((highlight) => (
            <div
              key={highlight.id}
              className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 cursor-pointer hover:border-slate-600 transition-colors group"
              onClick={() => { setPageNumber(highlight.pageNumber); setShowMobileHighlights(false) }}
            >
              <div className="flex items-start gap-2 mb-2">
                <div className="w-2.5 h-2.5 rounded-full shrink-0 mt-1" style={{ backgroundColor: highlight.color }} />
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{highlight.text}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded-full">Page {highlight.pageNumber}</span>
                {highlight.note && <span className="text-[10px] text-indigo-400">Has note ›</span>}
                <button 
                  onClick={(e) => { e.stopPropagation(); deleteHighlight(highlight.id) }}
                  className="text-xs text-red-400 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      {highlights.length > 0 && (
        <div className="p-4 border-t border-slate-700/50">
          <Button variant="outline" size="sm" className="w-full text-xs" onClick={exportHighlights}>
            <IoDownloadOutline className="w-3.5 h-3.5 mr-1.5" />
            Export Highlights
          </Button>
        </div>
      )}
    </div>
  )

  const theme = darkMode ? 'dark' : 'light'
  const bgColor = darkMode ? 'bg-slate-950' : 'bg-slate-100'
  const cardBg = darkMode ? 'bg-slate-900' : 'bg-white'
  const textPrimary = darkMode ? 'text-slate-100' : 'text-slate-800'
  const textSecondary = darkMode ? 'text-slate-400' : 'text-slate-500'
  const textMuted = darkMode ? 'text-slate-500' : 'text-slate-400'
  const borderColor = darkMode ? 'border-slate-800' : 'border-slate-200'

  return (
    <div className={`min-h-screen flex flex-col ${bgColor}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 shrink-0 ${darkMode ? 'glass border-slate-800' : 'bg-white/80 border-slate-200'}`}>
        <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5">
          <Link href="/dashboard" className="shrink-0">
            <Button variant="ghost" size="sm" className="p-1.5 sm:p-2 h-auto">
              <IoArrowBack className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </Link>

          <div className="flex-1 min-w-0 px-1">
            <h1 className={`font-semibold truncate text-sm sm:text-base leading-tight ${textPrimary}`}>
              {book.title}
            </h1>
            <p className={`text-[10px] sm:text-xs truncate ${textMuted}`}>
              {book.author}
            </p>
          </div>

          {/* Desktop Zoom */}
          <div className="hidden md:flex items-center gap-0.5 border-r border-slate-700 pr-2 mr-1">
            <Button variant="ghost" size="sm" className="p-1.5 h-auto" onClick={() => setScale(s => Math.max(s - 0.15, 0.5))}>
              <IoRemoveOutline className="w-4 h-4" />
            </Button>
            <span className={`text-xs min-w-[40px] text-center font-mono ${textSecondary}`}>
              {Math.round(scale * 100)}%
            </span>
            <Button variant="ghost" size="sm" className="p-1.5 h-auto" onClick={() => setScale(s => Math.min(s + 0.15, 2.5))}>
              <IoAddOutline className="w-4 h-4" />
            </Button>
          </div>

          {/* Theme Toggle */}
          <Button variant="ghost" size="sm" className="p-1.5 sm:p-2 h-auto shrink-0" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <IoSunnyOutline className="w-4 h-4 sm:w-5 sm:h-5" /> : <IoMoonOutline className="w-4 h-4 sm:w-5 sm:h-5" />}
          </Button>

          {/* Fullscreen - sm+ */}
          <Button variant="ghost" size="sm" className="hidden sm:flex p-1.5 sm:p-2 h-auto shrink-0" onClick={() => setIsFullscreen(!isFullscreen)}>
            {isFullscreen ? <IoContractOutline className="w-4 h-4 sm:w-5 sm:h-5" /> : <IoExpandOutline className="w-4 h-4 sm:w-5 sm:h-5" />}
          </Button>

          {/* Highlights toggle - lg+ */}
          <Button variant="ghost" size="sm" className="hidden lg:flex p-1.5 h-auto shrink-0" onClick={() => setShowSidebar(!showSidebar)}>
            <IoBookmarkOutline className="w-4 h-4" />
            {highlights.length > 0 && (
              <span className="ml-1 text-[10px] bg-indigo-500 text-white rounded-full w-4 h-4 flex items-center justify-center font-bold">
                {highlights.length > 9 ? '9+' : highlights.length}
              </span>
            )}
          </Button>

          {/* Mobile menu */}
          <Button variant="ghost" size="sm" className="lg:hidden p-1.5 h-auto shrink-0" onClick={() => setShowMobileMenu(!showMobileMenu)}>
            <IoEllipsisHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Progress bar */}
        <div className={`h-0.5 sm:h-1 ${darkMode ? 'bg-slate-900' : 'bg-slate-200'}`}>
          <motion.div
            className="h-full gradient-bg"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </header>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {showMobileMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden"
              onClick={() => setShowMobileMenu(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              className="fixed top-14 right-3 z-50 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden min-w-[180px] lg:hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                <span className="text-xs text-slate-400">Zoom</span>
                <div className="flex items-center gap-2">
                  <button onClick={() => setScale(s => Math.max(s - 0.15, 0.5))}
                    className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white">
                    <IoRemoveOutline className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-slate-200 font-mono min-w-[36px] text-center">{Math.round(scale * 100)}%</span>
                  <button onClick={() => setScale(s => Math.min(s + 0.15, 2.5))}
                    className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white">
                    <IoAddOutline className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <button onClick={() => { setShowMobileHighlights(true); setShowMobileMenu(false) }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors">
                <IoBookmarkOutline className="w-4 h-4" />
                Highlights
                {highlights.length > 0 && (
                  <span className="ml-auto text-xs bg-indigo-500 text-white rounded-full px-1.5">{highlights.length}</span>
                )}
              </button>
              <button onClick={() => { setIsFullscreen(!isFullscreen); setShowMobileMenu(false) }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors">
                {isFullscreen ? <IoContractOutline className="w-4 h-4" /> : <IoExpandOutline className="w-4 h-4" />}
                {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Body */}
      <div className="flex flex-1 min-h-0">
        {/* PDF Area */}
        <main className={`flex-1 overflow-auto ${isFullscreen ? 'fixed inset-0 z-30 overflow-auto pt-14' : ''}`}>
          <div className={`mx-auto pb-24 sm:pb-6 ${scale > 1.5 ? 'px-0' : 'px-2 sm:px-4 md:px-6'}`}
               style={{ maxWidth: scale > 1.5 ? '100%' : '900px' }}>
            <Card className={`overflow-hidden ${darkMode ? 'border-slate-800' : 'bg-white shadow-sm'}`}>
              <div className="relative" onMouseUp={handleTextSelection}>
                <Document
                  file={book.pdfUrl}
                  onLoadSuccess={onDocumentLoadSuccess}
                  loading={
                    <div className="flex flex-col items-center justify-center h-[50vh] sm:h-[70vh] gap-4">
                      <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                      <p className="text-xs text-slate-500">Loading PDF…</p>
                    </div>
                  }
                  error={
                    <div className="flex flex-col items-center justify-center h-[50vh] sm:h-[70vh] text-center p-6">
                      <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                        <IoBookmarkOutline className="w-7 h-7 text-slate-600" />
                      </div>
                      <p className="text-slate-200 font-medium mb-2">PDF not available</p>
                      <p className="text-slate-500 text-sm mb-5">Check the book configuration.</p>
                      <Link href="/dashboard"><Button size="sm">← Dashboard</Button></Link>
                    </div>
                  }
                >
                  <Page
                    pageNumber={pageNumber}
                    scale={scale}
                    className="shadow-xl"
                    renderTextLayer={true}
                    renderAnnotationLayer={true}
                  />
                </Document>
              </div>
            </Card>
          </div>
        </main>

        {/* Desktop Highlights Sidebar */}
        <AnimatePresence>
          {showSidebar && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="hidden lg:flex flex-col bg-slate-900 border-l border-slate-800 overflow-hidden shrink-0"
            >
              <div className="w-[300px] flex flex-col h-full">
                <HighlightsList />
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className={`fixed bottom-0 left-0 right-0 z-30 sm:hidden ${darkMode ? 'bg-slate-900/95 border-t border-slate-800' : 'bg-white/95 border-t border-slate-200'} backdrop-blur-xl`}>
        <div className="flex items-center justify-between px-2 py-2">
          <button
            onClick={goToPrevPage}
            disabled={pageNumber <= 1}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium text-sm transition-all disabled:opacity-30 ${
              darkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <IoChevronBack className="w-5 h-5" />
            <span className="text-xs">Prev</span>
          </button>

          <button
            onClick={() => { setEditingPage(true); setTimeout(() => pageInputRef.current?.focus(), 50) }}
            className="flex-1 mx-1"
          >
            {editingPage ? (
              <input
                ref={pageInputRef}
                type="number"
                value={pageInputValue}
                onChange={e => setPageInputValue(e.target.value)}
                onBlur={handlePageInputSubmit}
                onKeyDown={e => e.key === 'Enter' && handlePageInputSubmit()}
                placeholder={String(pageNumber)}
                className={`w-full text-center text-sm font-medium rounded-xl px-2 py-2 outline-none border focus:border-indigo-500 ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                }`}
                min={1}
                max={numPages}
              />
            ) : (
              <div className={`text-center py-2 rounded-xl ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'} transition-colors`}>
                <span className={`text-sm font-bold ${textPrimary}`}>{pageNumber}</span>
                <span className={`text-sm ${textMuted}`}> / {numPages || '—'}</span>
                <div className={`text-[10px] mt-0.5 ${textMuted}`}>{progress}% read</div>
              </div>
            )}
          </button>

          <button
            onClick={goToNextPage}
            disabled={pageNumber >= numPages}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium text-sm transition-all disabled:opacity-30 ${
              darkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <span className="text-xs">Next</span>
            <IoChevronForward className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Desktop Page Navigation */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`hidden sm:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-50 items-center gap-1 px-2 py-1.5 rounded-2xl ${darkMode ? 'bg-slate-900/90 border border-slate-700' : 'bg-white/90 border border-slate-200'} backdrop-blur-xl shadow-2xl`}
      >
        <Button variant="ghost" size="sm" onClick={goToPrevPage} disabled={pageNumber <= 1} className="p-2 h-auto">
          <IoChevronBack className="w-4 h-4" />
        </Button>

        <button
          onClick={() => { setEditingPage(true); setTimeout(() => pageInputRef.current?.focus(), 50) }}
          className="px-3 py-1 rounded-xl hover:bg-slate-800 transition-colors"
        >
          {editingPage ? (
            <input
              ref={pageInputRef}
              type="number"
              value={pageInputValue}
              onChange={e => setPageInputValue(e.target.value)}
              onBlur={handlePageInputSubmit}
              onKeyDown={e => e.key === 'Enter' && handlePageInputSubmit()}
              placeholder={String(pageNumber)}
              className="w-16 text-center text-sm bg-slate-800 text-slate-200 outline-none border border-indigo-500 rounded-lg px-1 py-0.5"
              min={1}
              max={numPages}
            />
          ) : (
            <span className="text-sm text-slate-400 font-medium">
              <span className="text-slate-200">{pageNumber}</span>
              {' / '}{numPages || '—'}
            </span>
          )}
        </button>

        <Button variant="ghost" size="sm" onClick={goToNextPage} disabled={pageNumber >= numPages} className="p-2 h-auto">
          <IoChevronForward className="w-4 h-4" />
        </Button>

        <div className="w-px h-5 bg-slate-700 mx-1" />
        <span className="text-[11px] text-slate-500 pr-1 font-mono">{progress}%</span>
      </motion.div>

      {/* Mobile Highlights Bottom Sheet */}
      <AnimatePresence>
        {showMobileHighlights && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileHighlights(false)}
              className="fixed inset-0 bg-black/60 z-50 lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              className="fixed bottom-0 left-0 right-0 z-60 bg-slate-900 rounded-t-2xl border-t border-slate-800 lg:hidden flex flex-col"
              style={{ maxHeight: '75vh' }}
            >
              <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto mt-2.5 mb-1 shrink-0" />
              <div className="flex-1 overflow-hidden">
                <HighlightsList />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Highlight Modal */}
      <Modal
        isOpen={showHighlightModal}
        onClose={() => { setShowHighlightModal(false); setSelectedText(''); setHighlightNote('') }}
        title="Add Highlight"
        size="md"
      >
        <div className="space-y-4">
          <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
            <p className="text-sm text-slate-400 line-clamp-4 leading-relaxed italic">"{selectedText}"</p>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2.5 uppercase tracking-wide">Color</label>
            <div className="flex gap-2.5 flex-wrap">
              {HIGHLIGHT_COLORS.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setSelectedColor(color.value)}
                  title={color.name}
                  className={`w-10 h-10 rounded-xl transition-all ${
                    selectedColor === color.value
                      ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900 scale-110'
                      : 'hover:scale-110 opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: color.value }}
                >
                  {selectedColor === color.value && (
                    <IoCheckmark className="w-5 h-5 text-black/60 mx-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wide">Note (optional)</label>
            <textarea
              value={highlightNote}
              onChange={(e) => setHighlightNote(e.target.value)}
              placeholder="Write your thoughts..."
              rows={3}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none text-sm transition-colors"
            />
          </div>

          <div className="flex gap-2.5">
            <Button variant="secondary" className="flex-1 text-sm" onClick={() => { setShowHighlightModal(false); setSelectedText(''); setHighlightNote('') }}>
              Cancel
            </Button>
            <Button className="flex-1 text-sm" onClick={saveHighlight}>
              Save
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

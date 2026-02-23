'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { books, categories } from '@/lib/books'
import { Card, GradientCard } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  IoArrowForward, IoSearchOutline, IoTimeOutline, IoStarOutline,
  IoBookOutline, IoSparklesOutline, IoGridOutline, IoListOutline,
  IoChevronDown, IoClose, IoFilterOutline
} from 'react-icons/io5'
import 'swiper/css'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function DashboardPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilterSheet, setShowFilterSheet] = useState(false)

  const filteredBooks = books.filter(book => {
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Random progress — stable per render via index
  const progresses = useRef(books.map(() => Math.floor(Math.random() * 50 + 20)))

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-5 sm:space-y-7 pb-6 sm:pb-10"
    >
      {/* Hero Banner */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl gradient-bg p-5 sm:p-8 md:p-12"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIgZmlsbD0iIzFmZjVmNyIgZmlsbC1vcGFjaXR5PSIwLjEiLz48L3N2Zz4=')] opacity-30" />
        <div className="absolute -right-10 -bottom-10 sm:-right-20 sm:-bottom-20 w-36 h-36 sm:w-64 sm:h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/90 text-xs sm:text-sm font-medium mb-3">
              <IoSparklesOutline className="w-3.5 h-3.5" />
              <span>Welcome back!</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
              Continue Your Journey
            </h1>
            <p className="text-white/80 text-sm sm:text-base max-w-md">
              Pick up where you left off or discover something new.
            </p>
          </div>
          <Button className="bg-white text-indigo-600 hover:bg-white/90 shadow-lg text-sm self-start sm:self-center shrink-0 whitespace-nowrap">
            Browse Library
          </Button>
        </div>
      </motion.div>

      {/* Continue Reading Carousel */}
      <motion.section variants={itemVariants}>
        <div className="flex items-center justify-between mb-3 sm:mb-5">
          <h2 className="text-lg sm:text-2xl font-bold text-slate-100">Continue Reading</h2>
          <Button variant="ghost" size="sm" className="shrink-0 text-xs sm:text-sm gap-1">
            View All <IoArrowForward className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Button>
        </div>

        <Swiper
          spaceBetween={12}
          className="pb-3"
          breakpoints={{
            0:    { slidesPerView: 1.15, spaceBetween: 10 },
            380:  { slidesPerView: 1.35, spaceBetween: 12 },
            480:  { slidesPerView: 1.7,  spaceBetween: 14 },
            640:  { slidesPerView: 2.2,  spaceBetween: 16 },
            768:  { slidesPerView: 2.6,  spaceBetween: 18 },
            1024: { slidesPerView: 3,    spaceBetween: 20 },
            1280: { slidesPerView: 4,    spaceBetween: 20 },
          }}
        >
          {books.map((book, i) => (
            <SwiperSlide key={book.id}>
              <Link href={`/books/${book.slug}`}>
                <Card hover className="p-3 sm:p-4 flex gap-3 group h-full">
                  {/* Book Thumb */}
                  <div className="w-16 h-24 sm:w-20 sm:h-28 md:w-24 md:h-32 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-lg sm:rounded-xl shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <IoBookOutline className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-400" />
                  </div>
                  {/* Info */}
                  <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
                    <div>
                      <h3 className="font-semibold text-slate-100 truncate group-hover:text-indigo-400 transition-colors text-sm leading-snug">{book.title}</h3>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{book.author}</p>
                      <span className="inline-block mt-1.5 px-2 py-0.5 text-[10px] font-medium bg-indigo-500/10 text-indigo-400 rounded-full">
                        {book.category}
                      </span>
                    </div>
                    <div>
                      <p className="text-[10px] sm:text-xs text-slate-500 mb-1.5 flex items-center gap-1">
                        <IoTimeOutline className="w-3 h-3 shrink-0" />
                        Page 45 of {book.pages}
                      </p>
                      <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full gradient-bg rounded-full" style={{ width: `${progresses.current[i]}%` }} />
                      </div>
                      <p className="text-[10px] text-slate-600 mt-0.5">{progresses.current[i]}% complete</p>
                    </div>
                  </div>
                </Card>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.section>

      {/* Search + Filter + View Toggle Row */}
      <motion.section variants={itemVariants} className="space-y-3">
        <div className="flex gap-2 sm:gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <IoSearchOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search books..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 sm:py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                <IoClose className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Mobile: Filter button — opens sheet */}
          <button
            onClick={() => setShowFilterSheet(true)}
            className="sm:hidden flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-400 text-sm shrink-0"
          >
            <IoFilterOutline className="w-4 h-4" />
            {selectedCategory !== 'All' && (
              <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
            )}
          </button>

          {/* View Mode Toggle */}
          <div className="hidden sm:flex items-center gap-1 p-1 bg-slate-800/50 border border-slate-700 rounded-xl shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <IoGridOutline className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <IoListOutline className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop category filter — horizontally scrollable */}
        <div className="hidden sm:flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 ${
                selectedCategory === category
                  ? 'gradient-bg text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-800/50 text-slate-400 hover:text-slate-200 border border-slate-700 hover:bg-slate-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Active filter pill on mobile */}
        {selectedCategory !== 'All' && (
          <div className="flex sm:hidden items-center gap-2">
            <span className="text-xs text-slate-500">Filter:</span>
            <button
              onClick={() => setSelectedCategory('All')}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full gradient-bg text-white text-xs font-medium"
            >
              {selectedCategory}
              <IoClose className="w-3 h-3" />
            </button>
          </div>
        )}
      </motion.section>

      {/* Library Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h2 className="text-lg sm:text-2xl font-bold text-slate-100">Library</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} found</p>
        </div>
        {/* View Mode Toggle — mobile only */}
        <div className="flex sm:hidden items-center gap-1 p-1 bg-slate-800/50 border border-slate-700 rounded-xl">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-500'}`}
          >
            <IoGridOutline className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-500'}`}
          >
            <IoListOutline className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Book Grid / List */}
      <AnimatePresence mode="wait">
        {filteredBooks.length > 0 ? (
          viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5"
            >
              {filteredBooks.map((book) => (
                <motion.div key={book.id} variants={itemVariants}>
                  <Link href={`/books/${book.slug}`}>
                    <GradientCard hover className="overflow-hidden group h-full">
                      {/* Book Cover */}
                      <div className="aspect-[3/4] bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                        {/* Center icon */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-20">
                          <IoBookOutline className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
                        </div>
                        <div className="absolute -inset-10 bg-indigo-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-4">
                          <span className="inline-block px-2 py-0.5 text-[10px] sm:text-xs font-medium bg-indigo-500/20 text-indigo-400 rounded-full mb-1.5 sm:mb-2">
                            {book.category}
                          </span>
                          <h3 className="text-sm sm:text-base font-bold text-white line-clamp-2 leading-tight">{book.title}</h3>
                          <p className="text-[11px] sm:text-sm text-slate-400 truncate mt-0.5">{book.author}</p>
                        </div>
                      </div>
                      {/* Bottom info */}
                      <div className="p-2.5 sm:p-4">
                        <p className="text-[11px] sm:text-sm text-slate-500 line-clamp-2 mb-2 sm:mb-3 leading-relaxed">
                          {book.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] sm:text-xs text-slate-500">{book.pages}p</span>
                          <div className="flex items-center gap-0.5 sm:gap-1">
                            <IoStarOutline className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-500" />
                            <span className="text-[11px] sm:text-xs text-slate-300 font-medium">4.8</span>
                          </div>
                        </div>
                      </div>
                    </GradientCard>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* List View */
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2 sm:space-y-3"
            >
              {filteredBooks.map((book) => (
                <motion.div key={book.id} variants={itemVariants}>
                  <Link href={`/books/${book.slug}`}>
                    <Card hover className="p-3 sm:p-4 group">
                      <div className="flex items-center gap-3 sm:gap-4">
                        {/* Thumb */}
                        <div className="w-12 h-16 sm:w-16 sm:h-22 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-lg shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
                          <IoBookOutline className="w-5 h-5 sm:w-7 sm:h-7 text-indigo-400" />
                        </div>
                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-slate-100 group-hover:text-indigo-400 transition-colors text-sm sm:text-base truncate">{book.title}</h3>
                              <p className="text-xs sm:text-sm text-slate-500 truncate">{book.author}</p>
                            </div>
                            <div className="flex items-center gap-0.5 shrink-0">
                              <IoStarOutline className="w-3.5 h-3.5 text-yellow-500" />
                              <span className="text-xs text-slate-300">4.8</span>
                            </div>
                          </div>
                          <p className="text-[11px] sm:text-xs text-slate-500 mt-1 line-clamp-1 sm:line-clamp-2 leading-relaxed hidden xs:block">{book.description}</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="px-2 py-0.5 text-[10px] font-medium bg-indigo-500/10 text-indigo-400 rounded-full">{book.category}</span>
                            <span className="text-[10px] text-slate-600">{book.pages} pages</span>
                          </div>
                        </div>
                        {/* Arrow */}
                        <IoArrowForward className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-14 sm:py-20"
          >
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <IoBookOutline className="w-8 h-8 text-slate-600" />
            </div>
            <p className="text-slate-400 font-medium mb-1">No books found</p>
            <p className="text-slate-600 text-sm">Try a different search or category</p>
            {(searchQuery || selectedCategory !== 'All') && (
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All') }}
                className="mt-4 px-4 py-2 rounded-xl text-sm gradient-bg text-white"
              >
                Clear filters
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Filter Bottom Sheet */}
      <AnimatePresence>
        {showFilterSheet && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilterSheet(false)}
              className="fixed inset-0 bg-black/60 z-40 sm:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 400 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 rounded-t-2xl border-t border-slate-800 sm:hidden"
            >
              {/* Handle */}
              <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto mt-3 mb-4" />
              <div className="px-4 pb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-semibold text-slate-100">Filter by Category</h3>
                  <button onClick={() => setShowFilterSheet(false)} className="p-1 text-slate-500">
                    <IoClose className="w-5 h-5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => { setSelectedCategory(category); setShowFilterSheet(false) }}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                        selectedCategory === category
                          ? 'gradient-bg text-white shadow-lg shadow-indigo-500/25'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

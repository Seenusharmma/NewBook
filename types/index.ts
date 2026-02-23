export interface HighlightColor {
  name: string
  value: string
  textClass: string
}

export const HIGHLIGHT_COLORS: HighlightColor[] = [
  { name: 'yellow', value: '#facc15', textClass: 'text-yellow-400' },
  { name: 'blue', value: '#60a5fa', textClass: 'text-blue-400' },
  { name: 'green', value: '#4ade80', textClass: 'text-green-400' },
  { name: 'pink', value: '#f472b6', textClass: 'text-pink-400' },
  { name: 'purple', value: '#c084fc', textClass: 'text-purple-400' },
]

export interface HighlightPosition {
  rects: DOMRect[]
  pageWidth: number
  pageHeight: number
}

export interface HighlightData {
  id: string
  userId: string
  bookId: string
  pageNumber: number
  text: string
  color: string
  note?: string
  position: HighlightPosition
  createdAt: Date
}

export interface BookData {
  id: string
  title: string
  author: string
  slug: string
  description?: string
  cover?: string
  pages: number
  category: string
  pdfUrl: string
}

export interface ReadingProgressData {
  id: string
  userId: string
  bookId: string
  currentPage: number
  percentage: number
  lastRead: Date
}

export interface BookmarkData {
  id: string
  userId: string
  bookId: string
  pageNumber: number
  createdAt: Date
}

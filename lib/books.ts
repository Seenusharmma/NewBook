import { BookData } from '@/types'

export const books: BookData[] = [
  {
    id: '1',
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    slug: 'eloquent-javascript',
    description: 'A modern introduction to programming with JavaScript.',
    cover: '/books/eloquent-javascript.jpg',
    pages: 450,
    category: 'Programming',
    pdfUrl: '/books/Eloquent_JavaScript_small.pdf'
  }
]

export const categories = ['All', 'Programming']

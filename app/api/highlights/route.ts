import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const bookSlug = searchParams.get('bookId')

    if (!bookSlug) {
      return NextResponse.json({ error: 'Book ID required' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId }
    })

    if (!user) {
      return NextResponse.json([])
    }

    const book = await prisma.book.findUnique({
      where: { slug: bookSlug }
    })

    if (!book) {
      return NextResponse.json([])
    }

    const highlights = await prisma.highlight.findMany({
      where: {
        userId: user.id,
        bookId: book.id
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(highlights)
  } catch (error) {
    console.error('Error fetching highlights:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { bookId: bookSlug, pageNumber, text, color, note, position } = body

    if (!bookSlug || !pageNumber || !text || !color) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    let user = await prisma.user.findUnique({
      where: { clerkId: userId }
    })

    if (!user) {
      try {
        user = await prisma.user.create({
          data: {
            clerkId: userId,
            email: undefined,
            name: 'User'
          }
        })
      } catch {
        user = await prisma.user.findUnique({
          where: { clerkId: userId }
        })
      }
    }

    let book = await prisma.book.findUnique({
      where: { slug: bookSlug }
    })

    if (!book) {
      book = await prisma.book.create({
        data: {
          title: bookSlug,
          author: 'Unknown',
          slug: bookSlug,
          pdfUrl: `/books/${bookSlug}.pdf`,
          pages: 1,
          category: 'Uncategorized'
        }
      })
    }

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const highlight = await prisma.highlight.create({
      data: {
        userId: user.id,
        bookId: book.id,
        pageNumber,
        text,
        color,
        note,
        position: position || {}
      }
    })

    return NextResponse.json(highlight, { status: 201 })
  } catch (error) {
    console.error('Error creating highlight:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const highlightId = searchParams.get('id')

    if (!highlightId) {
      return NextResponse.json({ error: 'Highlight ID required' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    await prisma.highlight.delete({
      where: {
        id: highlightId,
        userId: user.id
      }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting highlight:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

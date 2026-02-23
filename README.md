# BookVerse - Modern Book Reading Platform

A production-ready full-stack book reading application built with Next.js 14+, TypeScript, Tailwind CSS, Framer Motion, and more.

## Features

- **Authentication**: Clerk-based authentication with protected routes
- **Dashboard**: Beautiful book library with carousel and grid layouts
- **PDF Reader**: Smooth PDF viewing with react-pdf
- **Highlighting System**: 5 color options for text highlighting with notes
- **Reading Progress**: Track and save reading progress
- **Profile Page**: User statistics and achievements
- **Modern UI**: Glassmorphism, smooth animations, dark mode

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and add your credentials:

```env
# Clerk Authentication - Get from https://dashboard.clerk.com
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key
CLERK_SECRET_KEY=sk_test_your_key

# Database - MongoDB connection string
DATABASE_URL="mongodb://localhost:27017/bookverse"
```

### 3. Set Up Database

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to MongoDB (for MongoDB, use prisma db push instead of migrate)
npx prisma db push
```

### 4. Add Books

Place your PDF files in `public/books/` directory and update `lib/books.ts` with the book metadata.

Example structure:
```
public/books/
├── gatsby.pdf
├── 1984.pdf
└── pride.pdf
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
bookverse/
├── app/
│   ├── (auth)/           # Auth routes (sign-in, sign-up)
│   ├── (main)/           # Protected routes
│   │   ├── dashboard/    # Main dashboard
│   │   ├── books/[slug]/ # PDF reader
│   │   └── profile/      # User profile
│   ├── api/              # API routes
│   └── page.tsx          # Landing page
├── components/
│   ├── ui/               # Reusable UI components
│   ├── dashboard/        # Dashboard components
│   ├── reader/           # PDF reader components
│   └── providers/        # Context providers
├── lib/                  # Utilities
├── prisma/               # Database schema
└── types/                # TypeScript types
```

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **PDF Viewer**: react-pdf
- **Authentication**: Clerk
- **Database**: Prisma + MongoDB
- **Icons**: React Icons (Io5)

## License

MIT

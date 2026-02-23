'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { IoBookOutline, IoColorPaletteOutline, IoCloudOutline, IoFlashOutline, IoSparklesOutline, IoArrowForward } from 'react-icons/io5'

const features = [
  {
    icon: IoBookOutline,
    title: 'PDF Reading',
    description: 'Experience smooth, paginated reading with our optimized PDF viewer',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: IoColorPaletteOutline,
    title: 'Text Highlighting',
    description: 'Highlight with 5+ colors and add personal notes to passages',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: IoCloudOutline,
    title: 'Cloud Sync',
    description: 'Your highlights and progress sync across all devices',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: IoFlashOutline,
    title: 'Quick Notes',
    description: 'Capture thoughts instantly with our annotation system',
    color: 'from-green-500 to-emerald-500'
  }
]

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Literature Student',
    quote: 'BookVerse has transformed how I study. The highlighting feature is incredible!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  },
  {
    name: 'James Chen',
    role: 'Researcher',
    quote: 'Finally, a reading platform that understands what students need.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Book Blogger',
    quote: 'The clean interface and smooth animations make reading a joy.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform">
              <IoBookOutline className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">BookVerse</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/sign-in">
              <Button variant="ghost" size="sm" className="text-xs sm:text-sm px-3 sm:px-4">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button size="sm" className="shadow-lg shadow-indigo-500/25 text-xs sm:text-sm px-3 sm:px-4">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-24">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-pattern" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Blur orbs — smaller on mobile */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 w-[250px] sm:w-[400px] md:w-[600px] h-[250px] sm:h-[400px] md:h-[600px] bg-indigo-600/20 rounded-full blur-[100px] sm:blur-[150px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-1/4 right-1/4 w-[200px] sm:w-[350px] md:w-[500px] h-[200px] sm:h-[350px] md:h-[500px] bg-purple-600/20 rounded-full blur-[100px] sm:blur-[150px]" 
          />
          
          {/* Floating Elements — hidden on small mobile to prevent overflow */}
          <motion.div
            animate={{ y: [0, -30, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="hidden sm:block absolute top-32 right-[10%] lg:right-[15%] w-24 sm:w-28 lg:w-32 h-36 sm:h-40 lg:h-44 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl border border-white/5 backdrop-blur-sm"
          />
          <motion.div
            animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="hidden sm:block absolute bottom-40 left-[5%] lg:left-[10%] w-20 sm:w-24 lg:w-28 h-28 sm:h-32 lg:h-36 bg-gradient-to-br from-pink-500/15 to-indigo-500/15 rounded-2xl border border-white/5 backdrop-blur-sm"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs sm:text-sm font-medium mb-5 sm:mb-6"
            >
              <IoSparklesOutline className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Your personal digital library</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-5 sm:mb-6 leading-tight">
              <span className="text-slate-100">Rediscover </span>
              <span className="gradient-text">Reading</span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl md:text-2xl text-slate-400 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-2"
          >
            Experience your favorite books like never before with beautiful highlighting, 
            annotations, and seamless cloud sync.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
          >
            <Link href="/sign-up" className="w-full sm:w-auto">
              <Button size="lg" className="shadow-xl shadow-indigo-500/25 w-full sm:w-auto sm:px-10">
                Start Reading Free
                <IoArrowForward className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Browse Library
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 text-slate-500"
        >
          <div className="w-6 h-10 rounded-full border-2 border-slate-700 flex justify-center pt-2">
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-slate-500 rounded-full" 
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100 mb-4">
              Everything You Need to <span className="gradient-text">Read Better</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
              Powerful features designed for readers, students, and researchers
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {features.map((feature) => (
              <motion.div key={feature.title} variants={itemVariants}>
                <Card hover className="p-4 sm:p-6 h-full group">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 sm:mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-slate-100 mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-14 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-3 sm:mb-4">
              Loved by <span className="gradient-text">Readers</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              See what our community has to say
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-5 sm:p-6 h-full">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full ring-2 ring-indigo-500/30 shrink-0 overflow-hidden">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-slate-100 font-medium text-sm sm:text-base">{testimonial.name}</h4>
                      <p className="text-slate-500 text-xs sm:text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-slate-400 italic leading-relaxed text-sm sm:text-base">&ldquo;{testimonial.quote}&rdquo;</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center p-8 sm:p-12 md:p-16 rounded-2xl sm:rounded-3xl gradient-bg relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIgZmlsbD0iIzFmZjVmNyIgZmlsbC1vcGFjaXR5PSIwLjEiLz48L3N2Zz4=')] opacity-30" />
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
              Start Your Reading Journey
            </h2>
            <p className="text-white/80 text-sm sm:text-lg mb-6 sm:mb-8 max-w-xl mx-auto">
              Join thousands of readers who have transformed their reading experience
            </p>
            <Link href="/sign-up">
              <Button size="lg" className="bg-white text-indigo-600 hover:bg-white/90 shadow-xl">
                Get Started for Free
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg gradient-bg flex items-center justify-center">
              <IoBookOutline className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </div>
            <span className="text-base sm:text-lg font-semibold text-slate-300">BookVerse</span>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm text-center">
            &copy; 2026 BookVerse. Built with Next.js
          </p>
        </div>
      </footer>
    </div>
  )
}

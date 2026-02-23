'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useUser } from '@clerk/nextjs'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { IoPersonOutline, IoBookOutline, IoColorPaletteOutline, IoTimeOutline, IoDownloadOutline, IoSettingsOutline } from 'react-icons/io5'

const stats = [
  { icon: IoBookOutline, label: 'Books Read', value: '12' },
  { icon: IoColorPaletteOutline, label: 'Highlights', value: '156' },
  { icon: IoTimeOutline, label: 'Hours Read', value: '48' },
]

export default function ProfilePage() {
  const { user } = useUser()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-5 sm:space-y-8"
    >
      {/* Profile Header */}
      <Card className="p-5 sm:p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
          {user?.imageUrl ? (
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-[#6366f1]/20 shrink-0 overflow-hidden">
              <Image
                src={user.imageUrl}
                alt={user.fullName || 'User'}
                width={128}
                height={128}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full gradient-bg flex items-center justify-center shrink-0">
              <IoPersonOutline className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
            </div>
          )}
          
          <div className="flex-1 text-center sm:text-left min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f5f7] mb-2 truncate">
              {user?.fullName || 'Reader'}
            </h1>
            <p className="text-[#71717a] mb-3 sm:mb-4 text-sm sm:text-base truncate">
              {user?.emailAddresses[0]?.emailAddress}
            </p>
            <p className="text-[#a1a1aa] mb-5 sm:mb-6 text-sm sm:text-base">
              Passionate reader and learner. Love exploring new worlds through books.
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 justify-center sm:justify-start">
              <Button variant="outline" size="sm">
                <IoSettingsOutline className="w-4 h-4 mr-1.5 sm:mr-2" />
                Settings
              </Button>
              <Button variant="secondary" size="sm">
                <IoDownloadOutline className="w-4 h-4 mr-1.5 sm:mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 sm:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-3 sm:p-6 text-center">
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-2 sm:mb-4">
                <stat.icon className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-[#f5f5f7] mb-0.5 sm:mb-1">{stat.value}</p>
              <p className="text-[#71717a] text-xs sm:text-base">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-[#f5f5f7] mb-4 sm:mb-6">Recent Activity</h2>
        <div className="space-y-3 sm:space-y-4">
          {[
            { title: 'Finished "The Great Gatsby"', date: '2 hours ago', type: 'completed' },
            { title: 'Highlighted passage in "1984"', date: 'Yesterday', type: 'highlight' },
            { title: 'Started "To Kill a Mockingbird"', date: '2 days ago', type: 'started' },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-[#12121a] border border-[rgba(255,255,255,0.05)]"
            >
              <div className={`w-2 h-2 rounded-full shrink-0 ${
                activity.type === 'completed' ? 'bg-green-500' :
                activity.type === 'highlight' ? 'bg-yellow-500' : 'bg-[#6366f1]'
              }`} />
              <div className="flex-1 min-w-0">
                <p className="text-[#f5f5f7] text-sm sm:text-base truncate">{activity.title}</p>
                <p className="text-xs sm:text-sm text-[#71717a]">{activity.date}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Achievements */}
      <Card className="p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-[#f5f5f7] mb-4 sm:mb-6">Achievements</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { title: 'First Book', emoji: '📖', unlocked: true },
            { title: 'Bookworm', emoji: '🐛', unlocked: true },
            { title: 'Highlighter', emoji: '🖍️', unlocked: true },
            { title: 'Speed Reader', emoji: '⚡', unlocked: false },
          ].map((achievement) => (
            <div
              key={achievement.title}
              className={`p-3 sm:p-4 rounded-xl text-center ${
                achievement.unlocked 
                  ? 'bg-[#6366f1]/10 border border-[#6366f1]/20' 
                  : 'bg-[#12121a] opacity-50'
              }`}
            >
              <span className="text-2xl sm:text-3xl block mb-1.5 sm:mb-2">{achievement.emoji}</span>
              <p className="text-xs sm:text-sm text-[#a1a1aa]">{achievement.title}</p>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  )
}

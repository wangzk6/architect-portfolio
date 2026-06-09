'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants'

const NAV_HEIGHT = 80

export function Navbar() {
  const [activeSection, setActiveSection] = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)
  const isManualScrolling = useRef(false)

  // ===== Scroll Spy：距视口顶部最近的 section =====
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]')
    if (!sections.length) return

    const handleScroll = () => {
      if (isManualScrolling.current) return

      let current = 'hero'

      sections.forEach(section => {
        const rect = section.getBoundingClientRect()
        // 取 section 的顶部与视口顶部（+nav高度偏移）的距离
        // 距离 <= 0 表示该 section 已经进入视口顶部区域
        if (rect.top <= NAV_HEIGHT) {
          current = section.id
        }
      })

      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    // 立即触发一次，纠正初始状态
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    setActiveSection(id)
    isManualScrolling.current = true
    setMobileOpen(false)

    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

    setTimeout(() => {
      isManualScrolling.current = false
    }, 1200)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-dashboard-border bg-dashboard-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6">
        <button onClick={() => scrollTo('hero')} className="flex items-center gap-2">
          <span className="text-xl font-bold text-dashboard-accent">▣</span>
          <span className="text-sm font-medium text-dashboard-text hidden sm:inline">
            {SITE_CONFIG.name}
          </span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={cn(
                'relative px-3 py-1.5 text-sm rounded-md transition-colors',
                activeSection === item.id
                  ? 'text-dashboard-accent'
                  : 'text-dashboard-muted hover:text-dashboard-text'
              )}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-dashboard-accent rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs text-dashboard-success">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dashboard-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-dashboard-success" />
            </span>
            <span className="hidden sm:inline">ONLINE</span>
          </span>
          <button className="md:hidden p-1 text-dashboard-muted" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-b border-dashboard-border bg-dashboard-bg/95 backdrop-blur-md"
          >
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={cn(
                  'block w-full px-6 py-3 text-left text-sm',
                  activeSection === item.id ? 'text-dashboard-accent bg-dashboard-accent/5' : 'text-dashboard-muted'
                )}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

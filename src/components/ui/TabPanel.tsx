'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/cn'
import type { TabData } from '@/types'

interface TabPanelProps {
  tabs: TabData[]
  renderContent: (tab: TabData) => React.ReactNode
}

export function TabPanel({ tabs, renderContent }: TabPanelProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? '')

  return (
    <div>
      {/* Tab 按钮 */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
              activeTab === tab.id
                ? 'bg-dashboard-accent/15 text-dashboard-accent border border-dashboard-accent/30'
                : 'rounded-lg border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm text-dashboard-muted hover:text-dashboard-text'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 内容 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderContent(tabs.find(t => t.id === activeTab)!)}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

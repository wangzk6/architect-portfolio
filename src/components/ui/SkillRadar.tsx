'use client'

import { useEffect, useRef, useState } from 'react'
import * as echarts from 'echarts'
import type { SkillRadarData } from '@/types'

interface SkillRadarProps {
  data: SkillRadarData
}

export function SkillRadar({ data }: SkillRadarProps) {
  const chartRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<echarts.ECharts | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  // IntersectionObserver: 只在可见时初始化
  useEffect(() => {
    const el = chartRef.current?.parentElement
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // 初始化 / 重建 ECharts
  useEffect(() => {
    if (!isVisible || !chartRef.current) return

    // 每次都销毁旧实例重建，避免 React 19 strict mode 下
    // cleanup dispose 后实例残留的问题
    instanceRef.current?.dispose()
    instanceRef.current = echarts.init(chartRef.current)

    const option: echarts.EChartsOption = {
      radar: {
        center: ['50%', '50%'],
        radius: '65%',
        indicator: data.dimensions.map(d => ({
          name: d.name,
          max: d.max,
        })),
        axisName: {
          color: '#94a3b8',
          fontSize: 12,
          fontWeight: 500,
        },
        axisLine: { lineStyle: { color: '#334155' } },
        splitLine: { lineStyle: { color: '#1e293b' } },
        splitArea: { areaStyle: { color: ['transparent'] } },
      },
      series: [{
        type: 'radar',
        data: [{
          value: data.dimensions.map(d => d.value),
          name: '技能',
          areaStyle: { color: 'rgba(59, 130, 246, 0.15)' },
          lineStyle: { color: '#3b82f6', width: 2 },
          itemStyle: { color: '#3b82f6' },
          symbol: 'circle',
          symbolSize: 6,
        }],
        animationDuration: 1500,
        animationEasing: 'cubicOut',
      }],
    }

    instanceRef.current.setOption(option)

    const handleResize = () => instanceRef.current?.resize()
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      instanceRef.current?.dispose()
      instanceRef.current = null
    }
  }, [data, isVisible])

  return <div ref={chartRef} className="w-full h-[400px]" />
}

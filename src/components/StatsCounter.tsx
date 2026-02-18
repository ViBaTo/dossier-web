'use client'

import { useEffect, useRef, useState } from 'react'

interface Stat {
  value: number
  suffix: string
  prefix: string
  label: string
}

const stats: Stat[] = [
  { value: 10000, prefix: '+', suffix: '', label: 'Fichas generadas' },
  { value: 4, prefix: '', suffix: '', label: 'Idiomas soportados' },
  { value: 90, prefix: '', suffix: '%', label: 'Ahorro de tiempo' },
  { value: 99.9, prefix: '', suffix: '%', label: 'Uptime' },
]

function useCountUp(end: number, isVisible: boolean, duration = 2000) {
  const [count, setCount] = useState(0)
  const frameRef = useRef<number>(0)

  useEffect(() => {
    if (!isVisible) return

    const startTime = performance.now()
    const isDecimal = end % 1 !== 0

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const currentValue = eased * end

      setCount(isDecimal ? parseFloat(currentValue.toFixed(1)) : Math.floor(currentValue))

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }

    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [end, isVisible, duration])

  return count
}

function StatItem({ stat, isVisible }: { stat: Stat; isVisible: boolean }) {
  const count = useCountUp(stat.value, isVisible)

  return (
    <div className="text-center">
      <p className="text-4xl font-bold tracking-tight text-emerald-500 sm:text-5xl">
        {stat.prefix}
        <span className="font-mono">{stat.value === 99.9 ? count.toFixed(1) : count.toLocaleString('es-ES')}</span>
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm font-medium text-slate-600">{stat.label}</p>
    </div>
  )
}

export function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}

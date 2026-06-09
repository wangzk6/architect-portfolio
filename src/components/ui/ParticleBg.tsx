'use client'

import { useCallback, useEffect, useState } from 'react'
import { ParticlesProvider, Particles } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

function ParticleCanvas({ mobile }: { mobile: boolean }) {
  return (
    <Particles
      id="tsparticles"
      className="fixed inset-0 z-0 pointer-events-none"
      options={{
        fullScreen: false,
        fpsLimit: 60,
        particles: {
          number: { value: mobile ? 30 : 60, density: { enable: true } },
          color: { value: '#3b82f6' },
          opacity: { value: 0.15 },
          size: { value: mobile ? 1 : 1.5 },
          links: {
            enable: true,
            distance: mobile ? 100 : 150,
            color: '#3b82f6',
            opacity: 0.1,
            width: 1,
          },
          move: {
            enable: true,
            speed: mobile ? 0.3 : 0.6,
            direction: 'none' as const,
            outModes: 'bounce' as const,
          },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'grab' },
          },
          modes: {
            grab: {
              distance: 180,
              links: { opacity: 0.3 },
            },
          },
        },
        detectRetina: !mobile,
      }}
    />
  )
}

export function ParticleBg() {
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const particlesInit = useCallback(async (engine: Parameters<typeof loadSlim>[0]) => {
    await loadSlim(engine)
  }, [])

  return (
    <ParticlesProvider init={particlesInit}>
      <ParticleCanvas mobile={mobile} />
    </ParticlesProvider>
  )
}

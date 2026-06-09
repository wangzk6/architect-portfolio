import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ParticleBg } from '@/components/ui/ParticleBg'
import { HeroDashboard } from '@/components/sections/HeroDashboard'
import { ObservablePlatform } from '@/components/sections/ObservablePlatform'
import { LogPlatform } from '@/components/sections/LogPlatform'
import { AIAgentPlatform } from '@/components/sections/AIAgentPlatform'
import { CareerTimeline } from '@/components/sections/CareerTimeline'
import { SkillGraph } from '@/components/sections/SkillGraph'
import { AIChatbot } from '@/components/sections/AIChatbot'

export default function Page() {
  return (
    <>
      <ParticleBg />
      <Navbar />
      <main>
        <HeroDashboard />
        <ObservablePlatform />
        <LogPlatform />
        <AIAgentPlatform />
        <CareerTimeline />
        <SkillGraph />
        <AIChatbot />
      </main>
      <Footer />
    </>
  )
}

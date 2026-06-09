'use client'

import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SkillRadar } from '@/components/ui/SkillRadar'
import { TechTagCloud } from '@/components/ui/TechTagCloud'
import { skillRadar, techTags, softSkills } from '@/data/skills'

export function SkillGraph() {
  const handleTagClick = (tag: { name: string; relatedProject?: string }) => {
    if (tag.relatedProject) {
      document.getElementById(tag.relatedProject)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <SectionWrapper id="skills" title="技术能力图谱">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* 左：雷达图 */}
        <div className="flex justify-center">
          <SkillRadar data={skillRadar} />
        </div>

        {/* 右：标签云 + 软技能 */}
        <div className="space-y-8">
          <div>
            <h4 className="text-sm text-dashboard-muted mb-4 text-center lg:text-left">
              📌 技术栈 · 点击标签跳转关联项目
            </h4>
            <TechTagCloud tags={techTags} onTagClick={handleTagClick} />
          </div>

          <div>
            <h4 className="text-sm text-dashboard-muted mb-3 text-center lg:text-left">📋 工程素养</h4>
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {softSkills.map(s => (
                <span key={s} className="px-3 py-1 rounded-lg bg-dashboard-code text-xs text-dashboard-muted border border-dashboard-border">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

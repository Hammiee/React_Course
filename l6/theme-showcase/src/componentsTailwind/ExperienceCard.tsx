import type { Experience } from '../model'
import { Card } from './Card'
import { Heading } from './Heading'

function ExperienceCard({ experience }: { experience: Experience[] }) {
  return (
    <Card>
      <Heading>Experience</Heading>
      <div className="flex flex-col gap-3">
        {experience.map((exp) => (
          <div key={exp.company} className="flex justify-between gap-3">
            <div>
              <p className={`
                font-semibold text-sm
                light:text-slate-900
                dark:text-slate-100
                midnight:text-violet-200
              `}>
                {exp.role}
              </p>
              <p className="text-xs opacity-65">{exp.company}</p>
            </div>
            <span className="text-xs opacity-55">{exp.period}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default ExperienceCard

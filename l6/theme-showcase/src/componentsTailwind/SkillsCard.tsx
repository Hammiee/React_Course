import { skillCategories, type Skill, type SkillCategory } from '../model'
import { Card } from './Card';
import { Heading } from './Heading';

const categoryLabels: Record<SkillCategory, string> = {
  language: 'Languages',
  framework: 'Frameworks',
  tool: 'Tools',
  soft: 'Soft Skills',
}

const chips = {
  language: "bg-blue-100 text-blue-800 border-blue-300",
  framework: "bg-green-100 text-green-800 border-green-300",
  tool: "bg-yellow-100 text-yellow-800 border-yellow-300",
  soft: "bg-violet-100 text-violet-800 border-violet-300",
};

function SkillsCard({ skills }: { skills: Skill[] }) {
  const grouped = skillCategories.map((cat) => ({
    category: cat,
    label: categoryLabels[cat],
    items: skills.filter((s) => s.category === cat),
  })).filter((g) => g.items.length > 0)

  return (
    <Card>
      <Heading>
        Skills
      </Heading>
      {grouped.map((group) => (
        <div key={group.category} className="mb-3 last:mb-0">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide opacity-60">
            {group.label}
          </p>
          <div className="flex flex-wrap gap-2">
            {group.items.map((s) => (
              <span key={s.name} className={`
                ${chips[s.category]}
                px-3 py-1 rounded-full text-xs font-medium border
              `}>
                {s.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </Card>
  )
}

export default SkillsCard

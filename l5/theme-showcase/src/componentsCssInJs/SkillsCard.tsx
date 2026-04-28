import styled from '@emotion/styled'
import { skillCategories, type Skill, type SkillCategory } from '../model'
import { Card, Heading } from "./Card"

type ChipPalette = { bg: string; text: string; border: string };

const chips: Record<SkillCategory, ChipPalette> = {
  language: { bg: "#dbeafe", text: "#1e40af", border: "#93c5fd" },
  framework: { bg: "#dcfce7", text: "#166534", border: "#86efac" },
  tool: { bg: "#fef3c7", text: "#92400e", border: "#fcd34d" },
  soft: { bg: "#ede9fe", text: "#5b21b6", border: "#c4b5fd" },
};

const Chip = styled.span<{ category: SkillCategory }>`
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 500;
  border: 1px solid;

  ${({ category }) =>`
    background: ${chips[category].bg};
    color: ${chips[category].text};
    border-color: ${chips[category].border};
  `}
`

const SkillGroup = styled.div`
  margin-bottom: 12px;

  &:last-child {
    margin=bottom: 0;
  }
`

const SkillGroupLabel = styled.p`
  margin: 0 0 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  opacity: 0.6;
`

const SkillChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`

const categoryLabels: Record<SkillCategory, string> = {
  language: 'Languages',
  framework: 'Frameworks',
  tool: 'Tools',
  soft: 'Soft Skills',
}

function SkillsCard({ skills }: { skills: Skill[] }) {
  const grouped = skillCategories.map((cat) => ({
    category: cat,
    label: categoryLabels[cat],
    items: skills.filter((s) => s.category === cat),
  })).filter((g) => g.items.length > 0)

  return (
    <Card>
      <Heading>Skills</Heading>
      {grouped.map((group) => (
        <SkillGroup key={group.category}>
          <SkillGroupLabel>{group.label}</SkillGroupLabel>

          <SkillChips>
            {group.items.map((s) => (
              <Chip key={s.name} category={s.category}>
                {s.name}
              </Chip>
            ))}
          </SkillChips>
        </SkillGroup>
      ))}
    </Card>
  )
}

export default SkillsCard

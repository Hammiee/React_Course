import { skillCategories, type Skill, type SkillCategory } from '../model'
import cardStyles from './Card.module.scss'
import styles from './SkillsCard.module.scss'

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
    <div className={cardStyles.card}>
      <h3 className={cardStyles.heading}>Skills</h3>
      {grouped.map((group) => (
        <div key={group.category} className={styles.skillGroup}>
          <p className={styles.skillGroupLabel}>{group.label}</p>
          <div className={styles.skillGroupChips}>
            {group.items.map((s) => (
              <span key={s.name} className={`${styles.chip} ${styles[s.category]}`}>
                {s.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default SkillsCard

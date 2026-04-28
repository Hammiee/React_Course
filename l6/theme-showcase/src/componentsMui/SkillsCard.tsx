import { Box, Chip, Stack, Typography } from '@mui/material';
import { skillCategories, type Skill, type SkillCategory } from '../model'
import { Card } from './Card';

const chipStyles = {
  language: { bg: "#dbeafe", color: "#1e40af", border: "#93c5fd" },
  framework: { bg: "#dcfce7", color: "#166534", border: "#86efac" },
  tool: { bg: "#fef3c7", color: "#92400e", border: "#fcd34d" },
  soft: { bg: "#ede9fe", color: "#5b21b6", border: "#c4b5fd" },
};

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
      <Stack spacing={1}>
        <Typography
          variant="overline" 
          sx={(theme) => ({
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: theme.custom.headingColor,
        })}>
          Skills
        </Typography>
        <Stack spacing={2}>
          {grouped.map((group) => (
            <Box key={group.category}>
              <Typography
                variant="caption"
                sx={{
                  opacity: 0.6,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em"
                }}
              >
                {group.label}
              </Typography>

              <Stack
                sx={{
                  mt: 1,
                  flexWrap: "wrap",
                }}
                direction="row"
                spacing={1}
                useFlexGap
              >
                {group.items.map((s) => (
                  <Chip
                    key={s.name}
                    label={s.name}
                    size="small"
                    sx={{
                      backgroundColor: chipStyles[s.category].bg,
                      color: chipStyles[s.category].color,
                      border: `1px solid ${chipStyles[s.category].border}`,
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>
      </Stack>
    </Card>
  )
}

export default SkillsCard

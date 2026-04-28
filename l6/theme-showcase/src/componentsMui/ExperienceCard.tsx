import { Box, Stack, Typography } from '@mui/material'
import type { Experience } from '../model'
import { Card } from './Card'

function ExperienceCard({ experience }: { experience: Experience[] }) {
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
          Experience
        </Typography>

        <Stack spacing={1.5}>
          {experience.map((exp) => (
            <Box
              key={exp.company}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
            }}>
              <Box>
                <Typography
                    sx={(theme) => ({
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      color: theme.custom.appTitle,
                    })}
                >
                  {exp.role}
                </Typography>

                <Typography
                    variant="caption"
                    sx={{ opacity: 0.65 }}
                >
                  {exp.company}
                </Typography>
              </Box>

              <Typography
                variant="caption"
                sx={{ opacity: 0.55, whiteSpace: "nowrap" }}
              >
                {exp.period}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Stack>
    </Card>
  )
}

export default ExperienceCard

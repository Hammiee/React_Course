import { Stack, Typography } from "@mui/material"
import { Card } from "./Card"

function AboutCard({ text }: { text: string }) {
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
          About
        </Typography>
        <Typography
          variant="body2"
          sx={{ lineHeight: 1.65 }}
        >
          {text}
        </Typography>
      </Stack>
    </Card>
  )
}

export default AboutCard

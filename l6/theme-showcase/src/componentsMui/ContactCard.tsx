import { Box, Stack, Typography } from "@mui/material"
import { Card } from "./Card"

function ContactCard({ email, github, linkedin }: {
  email: string
  github: string
  linkedin: string
}) {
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
          Contact
        </Typography>

        <Stack spacing={0.5}>
          <Box>
            <Typography
              component="span"
              sx={(theme) => ({
                fontWeight: 550,
                color: theme.custom.appTitle,
                mr: 1,
              })}
            >
              Email:
            </Typography>
            <Typography component="span" variant="body2">
              {email}
            </Typography>
          </Box>

          <Box>
            <Typography
              component="span"
              sx={(theme) => ({
                fontWeight: 550,
                color: theme.custom.appTitle,
                mr: 1,
            })}>
             GitHub:
            </Typography>
            <Typography component="span" variant="body2">
              {github}
            </Typography>
          </Box>
          
          <Box>
            <Typography
              component="span"
              sx={(theme) => ({
                fontWeight: 550,
                color: theme.custom.appTitle,
                mr: 1,
            })}>
              LinkedIn:
            </Typography>
            <Typography component="span" variant="body2">
               {linkedin}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Card>
  )
}

export default ContactCard

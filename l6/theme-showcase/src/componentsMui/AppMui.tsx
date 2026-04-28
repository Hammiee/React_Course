import { useState } from "react"
import type { ThemeMode } from "../model"
import { allSkills, experience, profile, skills } from "../profileData"
import TopBar from "./TopBar"
import ProfileCard, { type Profile } from "./ProfileCard"
import AboutCard from "./AboutCard"
import ExperienceCard from "./ExperienceCard"
import ContactCard from "./ContactCard"
import SkillsCard from "./SkillsCard"

import { ThemeProvider, CssBaseline, Container, Stack } from "@mui/material";
import { lightTheme, darkTheme, midnightTheme } from "./theme";


function AppMui() {
  const [theme, setTheme] = useState<ThemeMode>('light')
  const [profileState, setProfileState] = useState<Profile>({
    ...profile,
    skills: skills,
  });

  const currentTheme =
    theme === "light"
      ? lightTheme
      : theme === "dark"
      ? darkTheme
      : midnightTheme;

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />

      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Stack spacing={2}>
          <TopBar theme={theme} onThemeChange={setTheme} />
          <ProfileCard
            profile={profileState}
            allSkills={allSkills}
            onSave={setProfileState}
          />
          <AboutCard text={profileState.bio} />
          <SkillsCard skills={profileState.skills} />
          <ExperienceCard experience={experience} />
          <ContactCard
            email={profile.email}
            github={profile.github}
            linkedin={profile.linkedin}
          />
        </Stack>
      </Container>
    </ThemeProvider>
    
  )
}

export default AppMui

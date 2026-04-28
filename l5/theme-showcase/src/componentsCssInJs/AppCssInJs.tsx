import { useState } from "react"
import TopBar from "./TopBar"
import type { ThemeMode } from "../model"
import { profile, skills, experience } from "../profileData"
import AboutCard from "./AboutCard"
import ContactCard from "./ContactCard"
import ExperienceCard from "./ExperienceCard"
import ProfileCard from "./ProfileCard"
import SkillsCard from "./SkillsCard"

import { ThemeProvider } from "@emotion/react"
import styled from "@emotion/styled"
import { themes } from "./theme"
import { GlobalStyles } from "./styles"

const AppWrapper = styled.div`
  min-height: 100vh;
  padding: 32px 16px;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.color};
`

const Container = styled.div`
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
`

function AppCssInJs() {
  const [theme, setTheme] = useState<ThemeMode>('light')

  return (
    <ThemeProvider theme={themes[theme]}>
      <GlobalStyles />
      <AppWrapper>
        <Container>
          <TopBar theme={theme} onThemeChange={setTheme} />
          <ProfileCard
            name={profile.name}
            title={profile.title}
            location={profile.location}
            avatar={profile.avatar}
          />
          <AboutCard text={profile.bio} />
          <SkillsCard skills={skills} />
          <ExperienceCard experience={experience} />
          <ContactCard
            email={profile.email}
            github={profile.github}
            linkedin={profile.linkedin}
          />
        </Container>
      </AppWrapper>
    </ThemeProvider>
  )
}

export default AppCssInJs

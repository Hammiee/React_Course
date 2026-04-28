import { useState } from 'react'
import type { ThemeMode } from '../model'
import { experience, profile, skills } from '../profileData'
import AboutCard from './AboutCard'
import ContactCard from './ContactCard'
import ExperienceCard from './ExperienceCard'
import ProfileCard from './ProfileCard'
import SkillsCard from './SkillsCard'
import TopBar from './TopBar'
import styles from './AppScss.module.scss'


function AppScss() {
  const [theme, setTheme] = useState<ThemeMode>('light')
  
  return (
    <div className={`theme-${theme}`}>
      <div className={styles.app}>
        <div className={styles.container}>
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
        </div>
      </div>
    </div>
  )
}

export default AppScss

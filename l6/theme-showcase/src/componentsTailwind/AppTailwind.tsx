import { useState } from "react"
import type { ThemeMode } from "../model"
import { experience, profile, skills } from "../profileData"
import TopBar from "./TopBar"
import ProfileCard from "./ProfileCard"
import AboutCard from "./AboutCard"
import SkillsCard from "./SkillsCard"
import ExperienceCard from "./ExperienceCard"
import ContactCard from "./ContactCard"
import './styles.css'

function AppTailwind() {
  const [theme, setTheme] = useState<ThemeMode>('light')
  
    return (
      <div className={`${theme} min-h-screen px-4 py-8
        light:bg-[#f1f5f9] light:text-[#334155]
        dark:bg-[#0f172a] dark:text-[#94a3b8]
        midnight:bg-[#1a1025] midnight:text-[#c4b5fd]
      `}>
        <div className="max-w-xl mx-auto flex flex-col gap-4">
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
    )
}

export default AppTailwind

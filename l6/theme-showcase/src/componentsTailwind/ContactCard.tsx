import { Card } from "./Card"
import { Heading } from "./Heading"

const item = "text-sm"

const label = `font-semibold mr-2
              light:text-slate-900
              dark:text-slate-200
              midnight:text-violet-300`

function ContactCard({ email, github, linkedin }: {
  email: string
  github: string
  linkedin: string
}) {
  return (
    <Card>
      <Heading>Contact</Heading>
      <div className="flex flex-col gap-2">
        <p className={item}>
          <span className={label}>Email</span>{email}
        </p>
        <p className={item}>
          <span className={label}>GitHub</span>{github}
        </p>
        <p className={item}>
          <span className={label}>LinkedIn</span>{linkedin}
        </p>
      </div>
    </Card>
  )
}

export default ContactCard

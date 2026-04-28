import { Card } from "./Card"

function ProfileCard({ name, title, location, avatar }: {
  name: string
  title: string
  location: string
  avatar: string
}) {
  return (
    <Card className="flex gap-5 items-center">
      <div className={`
        w-18 h-18 rounded-full flex items-center justify-center text-white font-bold
        light:bg-blue-500
        dark:bg-indigo-500
        midnight:bg-violet-600
      `}>
        {avatar}
      </div>
      <div>
        <h2 className={`
          text-xl font-bold
          light:text-slate-900
          dark:text-slate-100
          midnight:text-violet-200
        `}>
          {name}
        </h2>
        <p className="text-sm opacity-75">{title}</p>
        <p className="text-xs opacity-60">{location}</p>
      </div>
    </Card>
  )
}

export default ProfileCard

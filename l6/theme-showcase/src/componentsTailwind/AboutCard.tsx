import { Card } from "./Card"

function AboutCard({ text }: { text: string }) {
  return (
    <Card>
      <h3 className={`
        text-xs font-bold uppercase tracking-widest mb-2
        light:text-slate-500
        dark:text-slate-500
        midnight:text-violet-400
      `}>
        About
      </h3>
      <p className="text-sm leading-relaxed">
        {text}
      </p>
    </Card>
  )
}

export default AboutCard

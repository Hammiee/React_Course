import { Card, Heading } from "./Card"

function AboutCard({ text }: { text: string }) {
  return (
    <Card>
      <Heading>About</Heading>
      <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.65}}>
        {text}
      </p>
    </Card>
  )
}

export default AboutCard

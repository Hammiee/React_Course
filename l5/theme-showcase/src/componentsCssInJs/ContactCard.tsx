import styled from "@emotion/styled"
import { Card, Heading } from "./Card"

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

const Item = styled.p`
  margin: 0;
  font-size: 0.88rem;
`

const Label = styled.span`
  font-weight: 600;
  margin-right: 6px;
  color: ${({ theme }) => theme.contactLabel};
`

function ContactCard({ email, github, linkedin }: {
  email: string
  github: string
  linkedin: string
}) {
  return (
    <Card>
      <Heading>Contact</Heading>
      <List>
        <Item>
          <Label>Email</Label>{email}
        </Item>
        <Item>
          <Label>GitHub</Label>{github}
        </Item>
        <Item>
          <Label>LinkedIn</Label>{linkedin}
        </Item>
      </List>
    </Card>
  )
}

export default ContactCard

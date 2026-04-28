import { Card } from "./Card"
import styled from "@emotion/styled"

const Wrapper = styled(Card)`
  display: flex;
  align-items: center;
  gap: 20px;
`

const Avatar = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
  background: ${({ theme }) => theme.avatar};
`

const Name = styled.h2`
  margin: 0;
  font-size: 1.3rem;
  font-weight: 700;
  color: ${({ theme }) => theme.profileName};
`

const Title = styled.p`
  margin: 4px 0 0;
  font-size: 0.9rem;
  font-weight: 500;
  opacity: 0.75;
`

const Location = styled.p`
  margin: 4px 0 0;
  font-size: 0.8rem;
  opacity: 0.6;
`

function ProfileCard({ name, title, location, avatar }: {
  name: string
  title: string
  location: string
  avatar: string
}) {
  return (
    <Wrapper>
      <Avatar>{avatar}</Avatar>
      <div>
        <Name>{name}</Name>
        <Title>{title}</Title>
        <Location>{location}</Location>
      </div>
    </Wrapper>
  )
}

export default ProfileCard

import type { Experience } from '../model'
import { Card } from './Card'
import styled from '@emotion/styled'

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const Item = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
`

const Role = styled.p`
  margin: 0;
  font-weight: 600;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.experienceRole};
`

const Company = styled.p`
  margin: 2px 0 0;
  font-size: 0.8rem;
  opacity: 0.65;
`

const Period = styled.span`
  font-size: 0.78rem;
  white-space: nowrap;
  opacity: 0.55;
`

function ExperienceCard({ experience }: { experience: Experience[] }) {
  return (
    <Card>
      <h3 className="card-heading">Experience</h3>
      <List>
        {experience.map((exp) => (
          <Item key={exp.company}>
            <div>
              <Role>{exp.role}</Role>
              <Company>{exp.company}</Company>
            </div>
            <Period>{exp.period}</Period>
          </Item>
        ))}
      </List>
    </Card>
  )
}

export default ExperienceCard

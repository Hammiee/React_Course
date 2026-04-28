import { themes, type ThemeMode } from '../model';
import { Card } from './Card'
import styled from '@emotion/styled'

const Wrapper = styled(Card)`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const Title = styled.h1`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.appTitle};
`

const ThemeSelect = styled.select`
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  background: ${({ theme }) => theme.themeSelectBg};
  border-color: ${({ theme }) => theme.themeSelectBorder};
  color: ${({ theme }) => theme.themeSelectColor};
`

function TopBar({ theme, onThemeChange }: {
  theme: ThemeMode
  onThemeChange: (t: ThemeMode) => void
}) {
  return (
    <Wrapper>
      <Title>Theme Showcase</Title>
      <ThemeSelect
        value={theme}
        onChange={(e) => onThemeChange(e.target.value as ThemeMode)}
      >
        {themes.map((t) => (
          <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
        ))}
      </ThemeSelect>
    </Wrapper>
  )
}

export default TopBar

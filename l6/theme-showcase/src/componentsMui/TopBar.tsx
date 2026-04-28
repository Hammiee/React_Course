import { themes, type ThemeMode } from '../model';
import { Typography, Select, MenuItem, Box } from '@mui/material';
import { Card } from './Card';


function TopBar({ theme, onThemeChange }: {
  theme: ThemeMode
  onThemeChange: (t: ThemeMode) => void
}) {
  return (
    <Card>
      <Box sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <Typography
          sx={(theme) => ({
            fontWeight: 700,
            color: theme.custom.appTitle,
        })}>
          Theme Showcase
        </Typography>
        <Select
          size="small"
          value={theme}
          onChange={(e) => onThemeChange(e.target.value as ThemeMode)}
          sx={(theme) => ({
            borderRadius: "8px",
            fontSize: "0.85rem",
            fontWeight: 500,
            backgroundColor: theme.palette.background.default,
            color: theme.palette.text.primary,
          })}
        >
          {themes.map((t) => (
            <MenuItem key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</MenuItem>
          ))}
        </Select>
      </Box>
    </Card>
  )
}

export default TopBar

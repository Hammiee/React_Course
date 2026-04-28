import { themes, type ThemeMode } from '../model';
import { Card } from './Card';

function TopBar({ theme, onThemeChange }: {
  theme: ThemeMode
  onThemeChange: (t: ThemeMode) => void
}) {
  return (
    <Card className="flex justify-between items-center">
      <h1 className="
        text-sm font-bold
        light:text-slate-900
        dark:text-slate-100
        midnight:text-violet-200
      ">
        Theme Showcase
      </h1>
      <select
        className="
          px-3 py-1 rounded-lg border text-sm font-medium
          light:bg-slate-50 light:border-slate-300 light:text-slate-700
          dark:bg-slate-900 dark:border-slate-600 dark:text-slate-200
          midnight:bg-[#1a1025] midnight:border-violet-700 midnight:text-violet-200
        "
        value={theme}
        onChange={(e) => onThemeChange(e.target.value as ThemeMode)}
      >
        {themes.map((t) => (
          <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
        ))}
      </select>
    </Card>
  )
}

export default TopBar

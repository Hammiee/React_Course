import type { ThemeMode } from "../model";



export type ThemeTokens = {
  mode: ThemeMode;

  bg: string;
  color: string;

  cardBg: string
  cardBorder: string

  appTitle: string

  themeSelectBg: string
  themeSelectBorder: string
  themeSelectColor: string

  avatar: string
  profileName: string

  heading: string;

  experienceRole: string

  contactLabel: string

};


const lightTheme: ThemeTokens = {
  mode: "light",

  bg: '#f1f5f9',
  color: '#334155',

  cardBg: '#ffffff',
  cardBorder: '#e2e8f0',

  appTitle: '#0f172a',

  themeSelectBg: '#f8fafc',
  themeSelectBorder: '#cbd5e1',
  themeSelectColor: '#334155',

  avatar: '#3b82f6',
  profileName: '#0f172a',

  heading: '#64748b',

  experienceRole: '#0f172a',

  contactLabel: '#0f172a',

};

const darkTheme: ThemeTokens = {
  mode: "dark",

  bg: '#0f172a',
  color: '#94a3b8',

  cardBg: '#1e293b',
  cardBorder: '#334155',

  appTitle: '#f1f5f9',

  themeSelectBg: '#0f172a',
  themeSelectBorder: '#475569',
  themeSelectColor: '#e2e8f0',

  avatar: '#6366f1',
  profileName: '#f1f5f9',

  heading: '#64748b',
  experienceRole: '#e2e8f0',

  contactLabel: '#e2e8f0',

};

const midnightTheme: ThemeTokens = {
    mode: "midnight",

    bg: '#1a1025',
    color: '#c4b5fd',

    cardBg: '#261838',
    cardBorder: '#3b2756',

    appTitle: '#e9d5ff',

    themeSelectBg: '#1a1025',
    themeSelectBorder: '#5b21b6',
    themeSelectColor: '#e9d5ff',

    avatar: '#7c3aed',
    profileName: '#e9d5ff',

    heading: '#8b5cf6',
    experienceRole: '#e9d5ff',

    contactLabel: '#c4b5fd',

};

export const themes: Record<ThemeMode, ThemeTokens> = {
  light: lightTheme,
  dark: darkTheme,
  midnight: midnightTheme,
}
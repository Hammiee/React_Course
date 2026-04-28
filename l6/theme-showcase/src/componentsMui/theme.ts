import { createTheme } from "@mui/material";

declare module '@mui/material/styles' {
  interface Theme {
    custom: {
        cardBg: string;
        cardBorder: string;
        appTitle: string;
        headingColor: string;
        avatar: string;
    };
  }
  // allow configuration using `createTheme()`
  interface ThemeOptions {
    custom?: {
        cardBg: string;
        cardBorder: string;
        appTitle: string;
        headingColor: string;
        avatar: string;
    };
  }
}

const baseTheme = {
  typography: {
    fontFamily: '"Inter", "Segoe UI", sans-serif',
  },
};

export const darkTheme = createTheme({
  ...baseTheme,
  custom: {
    cardBg: "#1e293b",
    cardBorder: "#334155",
    appTitle: "#f1f5f9",
    headingColor: "#64748b",
    avatar: "#6366f1",
  },
  palette: {
    mode: 'dark',
    background: {
      default: "#0f172a",
      paper: "#1e293b",
    },
    text: {
      primary: "#94a3b8",
    },
  },
});

export const lightTheme = createTheme({
  ...baseTheme,
  custom: {
    cardBg: "#ffffff",
    cardBorder: "#e2e8f0",
    appTitle: "#0f172a",
    headingColor: "#64748b",
    avatar: "#3b82f6",
  },
  palette: {
    mode: "light",
    background: {
      default: "#f1f5f9",
      paper: "#ffffff",
    },
    text: {
      primary: "#334155",
    },
  },
});

export const midnightTheme = createTheme({
  ...baseTheme,
  custom: {
    cardBg: "#261838",
    cardBorder: "#3b2756",
    appTitle: "#e9d5ff",
    headingColor: "#8b5cf6",
    avatar: "#7c3aed",
  },
  palette: {
    mode: "dark",
    background: {
      default: "#1a1025",
      paper: "#261838",
    },
    text: {
      primary: "#c4b5fd",
    },
  },
});
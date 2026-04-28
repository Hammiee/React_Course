import { Card as MuiCard } from "@mui/material";

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <MuiCard
      sx={(theme) => ({
        p: 3,
        borderRadius: 1.5,
        border: "1px solid",
        backgroundColor: theme.custom.cardBg,
        borderColor: theme.custom.cardBorder,
      })}
    >
      {children}
    </MuiCard>
  );
}
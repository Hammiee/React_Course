import type {ReactNode} from "react";

interface Props {
    children: ReactNode;
    className?: string;
}

export function Card({ children, className }: Props) {
  return (
    <div className={`
      rounded-xl p-6 border
      light:bg-white light:border-slate-200
      dark:bg-slate-800 dark:border-slate-700
      midnight:bg-[#261838] midnight:border-[#3b2756]
      ${className}
    `}>
      {children}
    </div>
  );
}
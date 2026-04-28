import type {ReactNode} from "react";

interface Props {
    children: ReactNode;
    className?: string;
}

export function Heading({ children, className }: Props) {
  return (
    <h3 className={`
      text-xs font-bold uppercase tracking-widest mb-2
      light:text-slate-500
      dark:text-slate-500
      midnight:text-violet-400
      ${className}
    `}>
      {children}
    </h3>
  );
}
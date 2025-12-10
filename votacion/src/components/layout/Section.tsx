import { ReactNode } from "react";
import H3 from "../ui/H3";
import H2 from "../ui/H2";
import { H4 } from "../ui/H4";

// ======================================================
// SECTION
// ======================================================

interface SectionProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ title, children, className }: SectionProps) {
  return (
    <div className={`flex-col p-1 m-1 ${className}`}>
      {title && (
        <H2 className="flex-1 p-2">
          {title}
        </H2>
      )}

      <div className="flex-1 text-center mb-2 p-2 " >
        {children}
      </div >
      <line className="bg-gray-900 h-0.5 w-full  line-clamp-1"/>
    </div>
  );
}

// ======================================================
// ROW
// ======================================================

interface RowProps {
  children: ReactNode;
  className?: string;
  gap?: string;
}

export function Row({ children, className, gap = "gap-4" }: RowProps) {
  return (
    <div className={`flex flex-row ${className}`}>
      {children}
    </div>
  );
}

// ======================================================
// COLUMN
// ======================================================

interface ColumnProps {
  children: ReactNode;
  className?: string;
  gap?: string;
}

export function Column({ children, className, gap = "gap-4" }: ColumnProps) {
  return (
    <div className={`flex flex-col ${gap} ${className}`}>
      {children}
    </div>
  );
}

// ======================================================
// ITEM (contenedor pequeño con título opcional)
// ======================================================

interface ItemProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Item({ title, children, className }: ItemProps) {
  return (
    <div className={`flex flex-1 p-4 ${className}`}>
      {title && (
        <H4 className="flex-auto m-2">
          {title}
        </H4>
      )}

      <div className="flex-9">
        {children}
      </div>
    </div>
  );
}

// ======================================================
// GRID
// ======================================================

interface GridProps {
  children: ReactNode;
  cols?: number;
  className?: string;
}

export function Grid({ children, cols = 2, className }: GridProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-${cols} gap-4 ${className}`}>
      {children}
    </div>
  );
}

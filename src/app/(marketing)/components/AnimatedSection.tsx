import type { ReactNode, CSSProperties } from 'react';

export function AnimatedSection({ children, style, className }: { children: ReactNode; style?: CSSProperties; className?: string }) {
  return (
    <section
      style={style}
      className={`mkt-reveal-section${className ? ` ${className}` : ''}`}
    >
      {children}
    </section>
  );
}

export function AnimatedItem({ children, style, className }: { children: ReactNode; style?: CSSProperties; className?: string }) {
  return (
    <div style={style} className={`mkt-reveal-item${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  );
}

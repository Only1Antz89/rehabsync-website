import type { ReactNode } from 'react';
import { GradientButton } from './Glass';

export default function CtaButton({
  href,
  children,
  variant = 'primary',
  size = 'md',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'outline-light';
  size?: 'sm' | 'md' | 'lg';
}) {
  const mappedVariant =
    variant === 'outline-light' ? 'light' : variant === 'accent' ? 'primary' : variant;

  return (
    <GradientButton href={href} variant={mappedVariant} size={size}>
      {children}
    </GradientButton>
  );
}

import type { ReactNode } from 'react';
import { GradientButton } from './Glass';
import { appHref } from '@/lib/app-url';
import type { CallToAction } from '@/lib/profiles/types';

/**
 * A profile-declared call to action.
 *
 * `target: 'app'` resolves against the authenticated RehabSync application URL, so login, signup,
 * trial and dashboard links always point at the product rather than at this marketing site,
 * regardless of which profile is published.
 */
export function ProfileCta({
  cta,
  variant,
  size = 'md',
  children,
}: {
  cta: CallToAction;
  variant?: 'primary' | 'secondary' | 'outline' | 'light';
  size?: 'sm' | 'md' | 'lg';
  children?: ReactNode;
}) {
  const href = cta.target === 'app' ? appHref(cta.href) : cta.href;
  return (
    <GradientButton href={href} variant={variant} size={size}>
      {cta.label}
      {children}
    </GradientButton>
  );
}

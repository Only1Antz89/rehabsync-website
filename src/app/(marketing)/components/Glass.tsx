import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

type Tone = 'default' | 'strong' | 'dark';

export function GlassPanel({
  children,
  className,
  style,
  tone = 'default',
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  tone?: Tone;
  hover?: boolean;
}) {
  const toneClass = tone === 'strong' ? 'mkt-glass-strong' : 'mkt-glass';
  return (
    <div
      className={`${toneClass} mkt-gradient-border${hover ? ' mkt-card-hover' : ''}${className ? ` ${className}` : ''}`}
      style={{
        borderRadius: 18,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function GradientButton({
  href,
  children,
  variant = 'primary',
  size = 'md',
  style,
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'light';
  size?: 'sm' | 'md' | 'lg';
  style?: CSSProperties;
}) {
  const sizeStyles = {
    sm: { padding: '10px 18px', fontSize: 14 },
    md: { padding: '13px 24px', fontSize: 15 },
    lg: { padding: '16px 30px', fontSize: 16 },
  };

  const variantStyles: Record<string, CSSProperties> = {
    primary: {
      background: 'linear-gradient(135deg, #0F766E 0%, #0D9488 42%, #14B8A6 72%, #F97316 112%)',
      color: '#fff',
      boxShadow: '0 16px 34px rgba(13,148,136,.26)',
    },
    secondary: {
      background: 'linear-gradient(135deg, #0F172A, #1E293B)',
      color: '#fff',
      boxShadow: '0 14px 30px rgba(15,23,42,.22)',
    },
    outline: {
      background: 'rgba(255,255,255,.64)',
      color: 'var(--mkt-dark)',
      border: '1px solid rgba(13,148,136,.2)',
      backdropFilter: 'blur(14px)',
    },
    light: {
      background: 'rgba(255,255,255,.1)',
      color: '#fff',
      border: '1px solid rgba(255,255,255,.28)',
      backdropFilter: 'blur(14px)',
    },
  };

  return (
    <Link
      href={href}
      className="mkt-shimmer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        borderRadius: 12,
        fontWeight: 700,
        textDecoration: 'none',
        letterSpacing: 0,
        transition: 'transform .2s ease, box-shadow .2s ease, border-color .2s ease',
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...style,
      }}
    >
      {children}
    </Link>
  );
}

export function PageHero({
  label,
  title,
  subtitle,
  children,
  dark = false,
}: {
  label?: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
  dark?: boolean;
}) {
  return (
    <section className={`mkt-page-hero ${dark ? 'mkt-page-hero-dark' : 'mkt-page-hero-light'}`}>
      <div className="mkt-container" style={{ position: 'relative', textAlign: 'center' }}>
        {label && (
          <p
            style={{
              color: dark ? 'var(--mkt-primary-light)' : 'var(--mkt-primary-dark)',
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: '.1em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            {label}
          </p>
        )}
        <h1 className="mkt-page-title">{title}</h1>
        {subtitle && <p className="mkt-page-subtitle">{subtitle}</p>}
        {children && <div style={{ marginTop: 32 }}>{children}</div>}
      </div>
    </section>
  );
}

export function ClinicalImageFrame({
  src,
  alt,
  ratio = '4 / 3',
  style,
  priority = false,
}: {
  src: string;
  alt: string;
  ratio?: string;
  style?: CSSProperties;
  priority?: boolean;
}) {
  return (
    <GlassPanel
      tone="strong"
      style={{
        overflow: 'hidden',
        aspectRatio: ratio,
        position: 'relative',
        ...style,
      }}
    >
      <Image
        className="mkt-clinical-image"
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1279px) 50vw, 600px"
        quality={78}
      />
    </GlassPanel>
  );
}

export function MetricRail({
  metrics,
  dark = false,
}: {
  metrics: Array<{ value: string; label: string; accent?: string }>;
  dark?: boolean;
}) {
  return (
    <GlassPanel
      tone="strong"
      style={{
        padding: 18,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: 14,
        background: dark ? 'rgba(15,23,42,.46)' : undefined,
      }}
    >
      {metrics.map((metric) => (
        <div key={metric.label} style={{ padding: '12px 14px' }}>
          <p
            style={{
              fontSize: 32,
              fontWeight: 800,
              lineHeight: 1,
              color: metric.accent ?? 'var(--mkt-primary)',
              marginBottom: 6,
            }}
          >
            {metric.value}
          </p>
          <p
            style={{
              fontSize: 13,
              lineHeight: 1.35,
              color: dark ? 'rgba(255,255,255,.72)' : 'var(--mkt-gray-600)',
            }}
          >
            {metric.label}
          </p>
        </div>
      ))}
    </GlassPanel>
  );
}

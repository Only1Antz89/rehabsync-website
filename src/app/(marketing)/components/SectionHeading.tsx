export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = true,
  light = false,
}: {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <div style={{ textAlign: centered ? 'center' : 'left', marginBottom: 48, maxWidth: centered ? 700 : undefined, marginLeft: centered ? 'auto' : undefined, marginRight: centered ? 'auto' : undefined }}>
      {label && (
        <p
          style={{
            fontSize: 13,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: light ? 'var(--mkt-primary-light)' : 'var(--mkt-primary)',
            marginBottom: 12,
          }}
        >
          {label}
        </p>
      )}
      <h2
        style={{
          fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
          fontWeight: 800,
          letterSpacing: 0,
          lineHeight: 1.15,
          color: light ? '#fff' : 'var(--mkt-dark)',
          marginTop: label ? 8 : 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.6,
            color: light ? 'rgba(255,255,255,0.65)' : 'var(--mkt-gray-500)',
            marginTop: 16,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

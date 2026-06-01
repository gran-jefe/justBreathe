interface BreathCircleProps {
  size?: number;
  className?: string;
}

export default function BreathCircle({ size = 400, className = '' }: BreathCircleProps) {
  const rings = [
    { r: 80, opacity: 0.3, delay: '0s' },
    { r: 130, opacity: 0.2, delay: '0.8s' },
    { r: 180, opacity: 0.12, delay: '1.6s' },
  ];

  return (
    <svg
      viewBox="0 0 400 400"
      width={size}
      height={size}
      className={`animate-breath ${className}`}
    >
      {rings.map((ring, idx) => (
        <circle
          key={idx}
          cx="200"
          cy="200"
          r={ring.r}
          fill="none"
          stroke="var(--color-brand-primary)"
          strokeWidth="1.5"
          opacity={ring.opacity}
          style={{ animationDelay: ring.delay }}
          className="animate-breath"
        />
      ))}
    </svg>
  );
}

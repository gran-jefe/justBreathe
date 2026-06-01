import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'transparent';
}

export default function Logo({
  className = '',
  variant = 'default'
}: LogoProps) {
  const logoSrc = variant === 'transparent' ? '/logo-horizontal.svg' : '/logo-horizontal.svg';

  return (
    <Image
      src={logoSrc}
      alt="Just Breathe"
      width={180}
      height={50}
      priority
      className={`h-auto w-auto ${className}`}
    />
  );
}

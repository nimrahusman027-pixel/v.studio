import { useId } from 'react';

interface NexusLogoProps {
  size?: number;
  className?: string;
}

export function NexusLogo({ size = 32, className = '' }: NexusLogoProps) {
  const gradientId = useId();

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 24V8C6 6.89543 6.89543 6 8 6H12.5L19.5 26H24C25.1046 26 26 25.1046 26 24V8"
        stroke={`url(#${gradientId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 11L20 21"
        stroke="#06b6d4"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id={gradientId}
          x1="6"
          y1="6"
          x2="26"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

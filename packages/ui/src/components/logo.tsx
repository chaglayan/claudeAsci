import * as React from 'react';
import { cn } from '../lib/utils';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
  xl: 'h-16 w-16',
};

const textSizeClasses = {
  sm: 'text-lg',
  md: 'text-xl',
  lg: 'text-2xl',
  xl: 'text-3xl',
};

export function Logo({ size = 'md', showText = true, className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {/* Cook Hat SVG Icon */}
      <div className={cn('relative', sizeClasses[size])}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          {/* Chef Hat */}
          <circle cx="50" cy="30" r="20" className="fill-primary" />
          <circle cx="30" cy="35" r="15" className="fill-primary" />
          <circle cx="70" cy="35" r="15" className="fill-primary" />
          <circle cx="40" cy="25" r="12" className="fill-primary" />
          <circle cx="60" cy="25" r="12" className="fill-primary" />

          {/* Hat Band */}
          <rect x="25" y="45" width="50" height="12" rx="2" className="fill-primary" />

          {/* Apron / Body */}
          <path
            d="M25 57 L25 85 Q25 90 30 90 L70 90 Q75 90 75 85 L75 57 Z"
            className="fill-primary"
          />

          {/* Apron Details */}
          <path
            d="M35 65 L35 80 M50 65 L50 80 M65 65 L65 80"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            className="opacity-30"
          />

          {/* Smile / Spoon */}
          <ellipse cx="50" cy="72" rx="10" ry="6" className="fill-primary-foreground opacity-20" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span
            className={cn(
              'font-bold text-primary leading-tight',
              textSizeClasses[size]
            )}
          >
            Aşçısından
          </span>
          <span className="text-xs text-muted-foreground">
            Ev Yemekleri
          </span>
        </div>
      )}
    </div>
  );
}

export function LogoMark({ size = 'md', className }: Omit<LogoProps, 'showText'>) {
  return <Logo size={size} showText={false} className={className} />;
}

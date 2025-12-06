import * as React from 'react';
import { Globe } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './dropdown-menu';

interface LanguageSwitcherProps {
  currentLocale: string;
  locales: { code: string; label: string; flag: string }[];
  onLocaleChange: (locale: string) => void;
  className?: string;
}

export function LanguageSwitcher({
  currentLocale,
  locales,
  onLocaleChange,
  className,
}: LanguageSwitcherProps) {
  const currentLanguage = locales.find((l) => l.code === currentLocale);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={cn('gap-2', className)}>
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">{currentLanguage?.flag}</span>
          <span className="hidden md:inline">{currentLanguage?.label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {locales.map((locale) => (
          <DropdownMenuItem
            key={locale.code}
            onClick={() => onLocaleChange(locale.code)}
            className={cn(
              'gap-2',
              currentLocale === locale.code && 'bg-accent'
            )}
          >
            <span>{locale.flag}</span>
            <span>{locale.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

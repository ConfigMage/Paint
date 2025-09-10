'use client';

import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme, type Theme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const themes: { value: Theme; label: string; icon: React.ReactNode }[] = [
    { value: 'light', label: 'Light', icon: <Sun className="h-4 w-4" /> },
    { value: 'dark', label: 'Dark', icon: <Moon className="h-4 w-4" /> },
    { value: 'system', label: 'System', icon: <Monitor className="h-4 w-4" /> },
  ];

  return (
    <div className="flex items-center rounded-lg border bg-background p-1">
      {themes.map((themeOption) => (
        <Button
          key={themeOption.value}
          variant="ghost"
          size="sm"
          onClick={() => setTheme(themeOption.value)}
          className={cn(
            "h-8 px-2 text-xs",
            theme === themeOption.value && "bg-accent text-accent-foreground"
          )}
        >
          {themeOption.icon}
          <span className="ml-1 hidden sm:inline">{themeOption.label}</span>
        </Button>
      ))}
    </div>
  );
}
'use client';

import { useEffect, useState } from 'react';
import { useTheme } from '@/lib/theme-context';
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = () => {
    toggleTheme();
  };

  if (!mounted) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle theme"
      className="inline-flex items-center gap-2 rounded-md border border-gray-300 dark:border-gray-600 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
    >
      {theme === 'dark' ? (
        <>
          <SunIcon className="h-5 w-5" />
          <span>Light</span>
        </>
      ) : (
        <>
          <MoonIcon className="h-5 w-5" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
}



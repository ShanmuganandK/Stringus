import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type ThemeMode = 'light' | 'dark';

function syncThemeColorMeta() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;
  const surface = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-surface')
    .trim();
  if (surface) {
    meta.setAttribute('content', surface);
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'dark' : 'light');
    setMounted(true);
    syncThemeColorMeta();
  }, []);

  function toggleTheme() {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('stringus-theme', next);
    } catch {
      // Ignore storage access errors in restricted privacy modes
    }
    setTheme(next);
    syncThemeColorMeta();
  }

  const label = !mounted
    ? 'Toggle color theme'
    : theme === 'dark'
      ? 'Switch to light theme'
      : 'Switch to dark theme';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface-elevated text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle"
    >
      {mounted && theme === 'dark' ? (
        <Sun className="h-4 w-4 text-brass" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-ink" aria-hidden="true" />
      )}
    </button>
  );
}

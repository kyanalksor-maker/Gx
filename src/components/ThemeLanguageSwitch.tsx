'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Moon, Sun, Languages } from 'lucide-react'
import { useUIStore } from '@/stores/ui.store'

const THEME_KEY = 'gx-theme'
const LOCALE_KEY = 'gx-locale'

export function ThemeLanguageSwitch() {
  const theme = useUIStore((state) => state.theme)
  const locale = useUIStore((state) => state.locale)
  const setTheme = useUIStore((state) => state.setTheme)
  const setLocale = useUIStore((state) => state.setLocale)

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null
    const storedLocale = window.localStorage.getItem(LOCALE_KEY) as 'ar' | 'en' | null
    const initialTheme = storedTheme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const initialLocale = storedLocale ?? 'ar'
    setTheme(initialTheme)
    setLocale(initialLocale)
    applyTheme(initialTheme)
    applyLocale(initialLocale)
  }, [setLocale, setTheme])

  const applyTheme = (nextTheme: 'light' | 'dark') => {
    const root = document.documentElement
    if (nextTheme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    window.localStorage.setItem(THEME_KEY, nextTheme)
  }

  const applyLocale = (nextLocale: 'ar' | 'en') => {
    const root = document.documentElement
    root.lang = nextLocale
    root.dir = nextLocale === 'ar' ? 'rtl' : 'ltr'
    window.localStorage.setItem(LOCALE_KEY, nextLocale)
  }

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    applyTheme(nextTheme)
  }

  const toggleLocale = () => {
    const nextLocale = locale === 'ar' ? 'en' : 'ar'
    setLocale(nextLocale)
    applyLocale(nextLocale)
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleTheme}
        className="h-9 w-9 p-0 hover:bg-slate-100 dark:hover:bg-slate-800"
        title={theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleLocale}
        className="h-9 w-9 p-0 hover:bg-slate-100 dark:hover:bg-slate-800"
        title={locale === 'ar' ? 'English' : 'العربية'}
      >
        <Languages className="h-4 w-4" />
      </Button>
    </div>
  )
}

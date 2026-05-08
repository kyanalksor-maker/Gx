'use client'

import Link from 'next/link'
import { Bell, Dumbbell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeLanguageSwitch } from '@/components/ThemeLanguageSwitch'
import { useAuth } from '@/hooks/useAuth'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'الرئيسية' },
  { href: '#features', label: 'المميزات' },
  { href: '#pricing', label: 'الباقات' },
]

export function SiteHeader({ showNotifications = true }: { showNotifications?: boolean }) {
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  const { session, signOut, isLoading } = useAuth()
  const isAuthenticated = !isLoading && Boolean(session?.access_token)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/90 shadow-sm backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-950/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-3 transition-all duration-200 hover:opacity-90">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/10">
              <Dumbbell className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black text-slate-900 dark:text-white">GX GYM</span>
              <span className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">نظام إدارة متكامل</span>
            </div>
          </Link>

          <nav className={`${isHomePage ? 'hidden md:flex' : 'hidden'} flex-wrap items-center gap-2`}>
            {isHomePage && navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full px-5 text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:bg-blue-950/70 dark:hover:text-blue-300"
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </nav>
          {isHomePage && (
            <div className="flex flex-wrap items-center gap-2 overflow-x-auto py-2 md:hidden">
              {navLinks.map((link) => (
                <Link key={`${link.href}-mobile`} href={link.href} className="shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-slate-200 bg-white/90 px-4 text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-600 dark:hover:bg-blue-950/70"
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3">
            {showNotifications && (
              <Link href="/notifications" className="relative">
                <Button variant="ghost" size="sm" className="relative rounded-full p-2">
                  <Bell className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                  <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-950"></span>
                </Button>
              </Link>
            )}
            <ThemeLanguageSwitch />
            {isLoading ? (
              <div className="flex items-center gap-2">
                <span className="h-10 w-24 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse"></span>
                <span className="hidden sm:inline-flex h-10 w-24 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse"></span>
              </div>
            ) : isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <Button size="sm" variant="outline" className="hidden sm:inline-flex rounded-full px-5 border-blue-200 dark:border-blue-900">
                    لوحة التحكم
                  </Button>
                </Link>
                <Button size="sm" variant="outline" className="hidden sm:inline-flex rounded-full px-5" onClick={signOut}>
                  تسجيل الخروج
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button size="sm" variant="outline" className="hidden sm:inline-flex rounded-full px-5 border-blue-200 dark:border-blue-900">
                    تسجيل الدخول
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button size="sm" className="hidden sm:inline-flex rounded-full px-5">
                    إنشاء حساب
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

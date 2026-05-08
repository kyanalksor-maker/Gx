'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { CalendarCheck, Dumbbell, Users, Activity, CreditCard, ClipboardX, Settings2, ShieldCheck, Bell, Menu, X } from 'lucide-react'

const links = [
  { href: '/dashboard', label: 'لوحة التحكم', icon: Activity },
  { href: '/members', label: 'الأعضاء', icon: Users },
  { href: '/coaches', label: 'المدربون', icon: Dumbbell },
  { href: '/classes', label: 'الدورات', icon: CalendarCheck },
  { href: '/attendance', label: 'الحضور', icon: ShieldCheck },
  { href: '/subscriptions', label: 'الاشتراكات', icon: CreditCard },
  { href: '/payments', label: 'المدفوعات', icon: ClipboardX },
  { href: '/reports', label: 'التقارير', icon: Activity },
  { href: '/settings', label: 'الإعدادات', icon: Settings2 },
  { href: '/notifications', label: 'الإشعارات', icon: Bell },
]

export function Sidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">لوحة التحكم</p>
          <p className="text-base font-semibold text-slate-900 dark:text-white">القائمة السريعة</p>
        </div>
        <Button
          size="sm"
          variant="outline"
          className="rounded-full border-slate-300 bg-white/95 px-3 py-2 text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      <aside className="hidden h-full w-full max-w-[22rem] flex-col gap-5 rounded-[2rem] border border-slate-200/70 bg-white/85 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/95 lg:flex">
        <div className="rounded-3xl bg-slate-100 p-4 dark:bg-slate-900">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">التحكم</p>
          <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">التنقل في النظام</h2>
        </div>
        <nav className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-5 w-5" />
                {link.label}
              </Link>
            )
          })}
        </nav>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative z-10 flex h-full w-[min(85vw,20rem)] flex-col gap-4 overflow-y-auto rounded-r-[2rem] border-r border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">تنقل سريع</p>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">القائمة</h2>
              </div>
              <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="space-y-2">
              {links.map((link) => {
                const Icon = link.icon
                const active = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition-all ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  )
}

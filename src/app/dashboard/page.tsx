'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type DashboardSummary = {
  totalMembers: number
  totalCoaches: number
  totalClasses: number
  revenue: number
  recentAttendance: Array<{ id: string; member_id: string; checkin_at: string; status: string }>
}

export default function DashboardPage() {
  const { session, isLoading } = useAuth()
  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !session?.access_token) {
      router.replace('/auth/login')
    }
  }, [isLoading, session, router])

  useEffect(() => {
    const fetchSummary = async () => {
      if (!session?.access_token) return
      const response = await fetch('/api/dashboard', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'حدث خطأ أثناء تحميل البيانات')
        return
      }
      setSummary(data)
    }
    fetchSummary()
  }, [session, isLoading])

  if (isLoading || !session?.access_token) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <SiteHeader />
        <div className="mx-auto max-w-screen-2xl px-4 py-24 text-center lg:px-6">
          <p className="text-base text-slate-300">جاري التحقق من حالة الدخول...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <SiteHeader />
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[22rem_1fr] lg:px-6">
        <Sidebar />
        <main>
          <div className="rounded-[2rem] bg-white p-8 shadow-soft dark:bg-slate-900">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-blue-600">ملخص الأداء</p>
                <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">لوحة التحكم الرئيسية</h1>
              </div>
              <Button variant="outline" size="sm" className="rounded-full px-5">
                تحديث البيانات
              </Button>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">الأعضاء النشطون</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{summary?.totalMembers ?? '...'}</p>
              </div>
              <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">المدربون</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{summary?.totalCoaches ?? '...'}</p>
              </div>
              <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">الدورات الحالية</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{summary?.totalClasses ?? '...'}</p>
              </div>
              <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">إجمالي الإيرادات</p>
                <p className="mt-3 text-3xl font-semibold text-blue-600 dark:text-blue-400">${summary?.revenue ?? '...'}</p>
              </div>
            </div>
            <section className="mt-8 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">آخر الحضور</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">عرض سجل التحقق الأخير بسرعة.</p>
                </div>
                <Button variant="ghost" size="sm" className="rounded-full px-4 text-slate-700 dark:text-slate-300">
                  عرض الكل
                </Button>
              </div>
              <div className="mt-5 space-y-3">
                {summary?.recentAttendance.length ? (
                  summary.recentAttendance.map((item) => (
                    <div key={item.id} className="flex items-center justify-between rounded-3xl bg-white px-5 py-4 shadow-sm dark:bg-slate-900">
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">عضو {item.member_id}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{new Date(item.checkin_at).toLocaleString('ar-EG')}</p>
                      </div>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 dark:bg-blue-900/20 dark:text-blue-200">{item.status}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-600 dark:text-slate-300">لا توجد بيانات حضور حديثة.</p>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}

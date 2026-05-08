'use client'

import { useEffect, useState } from 'react'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type ReportData = {
  totalMembers: number
  totalRevenue: number
  activeSubscriptions: number
  attendanceRate: number
}

export default function ReportsPage() {
  const { session } = useAuth()
  const [reportData, setReportData] = useState<ReportData | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchReports = async () => {
      if (!session?.access_token) return
      const response = await fetch('/api/reports', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'حدثت مشكلة في تحميل التقارير.')
        return
      }
      setReportData(data.data)
    }
    fetchReports()
  }, [session])

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <SiteHeader />
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[18rem_1fr] lg:px-6">
        <Sidebar />
        <main className="space-y-6">
          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">التقارير والتحليلات</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">نظرة عامة على أداء الجيم وإحصائيات مفصلة.</p>
              </div>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          {reportData && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">إجمالي الأعضاء</h3>
                <p className="mt-2 text-3xl font-bold text-brand-600">{reportData.totalMembers}</p>
              </section>
              <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">الإيرادات الإجمالية</h3>
                <p className="mt-2 text-3xl font-bold text-green-600">${reportData.totalRevenue}</p>
              </section>
              <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">الاشتراكات النشطة</h3>
                <p className="mt-2 text-3xl font-bold text-blue-600">{reportData.activeSubscriptions}</p>
              </section>
              <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">معدل الحضور</h3>
                <p className="mt-2 text-3xl font-bold text-purple-600">{reportData.attendanceRate}%</p>
              </section>
            </div>
          )}

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">رسوم بيانية وتحليلات</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">إحصائيات الحضور</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">رسم بياني لمعدلات الحضور الشهرية.</p>
                {/* Placeholder for chart */}
                <div className="mt-4 h-32 rounded-lg bg-slate-100 dark:bg-slate-800"></div>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">الإيرادات</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">رسم بياني للإيرادات الشهرية.</p>
                {/* Placeholder for chart */}
                <div className="mt-4 h-32 rounded-lg bg-slate-100 dark:bg-slate-800"></div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">تقارير مفصلة</h2>
            <div className="grid gap-4">
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">تقرير الأعضاء</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">قائمة بجميع الأعضاء مع تفاصيل الاشتراكات.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">تقرير المدفوعات</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">تفاصيل جميع المدفوعات والفواتير.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">تقرير الدورات</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">إحصائيات الحضور والمشاركة في الدورات.</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
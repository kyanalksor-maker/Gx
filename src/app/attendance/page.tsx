'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type AttendancePayload = {
  id: string
  member_id: string
  class_id: string | null
  checkin_at: string
  status: string
}

export default function AttendancePage() {
  const { session } = useAuth()
  const [attendance, setAttendance] = useState<AttendancePayload[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAttendance = async () => {
      if (!session?.access_token) return
      const response = await fetch('/api/attendance', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'حدثت مشكلة في تحميل سجل الحضور.')
        return
      }
      setAttendance(data.data ?? [])
    }
    fetchAttendance()
  }, [session])

  const handleCheckIn = async (memberId: string, status: string) => {
    if (!session?.access_token) return
    const response = await fetch('/api/attendance', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        member_id: memberId,
        status,
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في تسجيل الحضور.')
      return
    }
    setAttendance((prev) => [data.data[0], ...prev])
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <SiteHeader />
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[18rem_1fr] lg:px-6">
        <Sidebar />
        <main className="space-y-6">
          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">نظام الحضور</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">تتبع حضور الأعضاء وإدارة تسجيل الدخول.</p>
              </div>
              <Button variant="outline">QR Check-in</Button>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">تسجيل حضور سريع</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <Button onClick={() => handleCheckIn('sample-member-1', 'present')} className="bg-green-600 hover:bg-green-700">
                تسجيل حضور
              </Button>
              <Button onClick={() => handleCheckIn('sample-member-2', 'late')} variant="outline" className="border-yellow-300 text-yellow-700 hover:bg-yellow-50">
                تأخير
              </Button>
              <Button onClick={() => handleCheckIn('sample-member-3', 'absent')} variant="outline" className="border-red-300 text-red-700 hover:bg-red-50">
                غياب
              </Button>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">سجل الحضور اليومي</h2>
            <div className="grid gap-4">
              {attendance.length ? (
                attendance.map((record) => (
                  <div key={record.id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">عضو {record.member_id}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {new Date(record.checkin_at).toLocaleString('ar-EG')}
                        </p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        record.status === 'present'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/25 dark:text-green-200'
                          : record.status === 'late'
                          ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/25 dark:text-yellow-200'
                          : 'bg-red-100 text-red-700 dark:bg-red-900/25 dark:text-red-200'
                      }`}>
                        {record.status === 'present' ? 'حاضر' : record.status === 'late' ? 'متأخر' : 'غائب'}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-600 dark:text-slate-300">لا توجد سجلات حضور حتى الآن.</p>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
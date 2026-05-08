'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type CoachPayload = {
  id: string
  specialties: string[]
  certification: string
  rating: number
  users: { full_name: string; email: string }
}

export default function CoachesPage() {
  const { session } = useAuth()
  const [coaches, setCoaches] = useState<CoachPayload[]>([])
  const [error, setError] = useState<string | null>(null)
  const [certification, setCertification] = useState('')
  const [coachEmail, setCoachEmail] = useState('')

  useEffect(() => {
    const fetchCoaches = async () => {
      if (!session?.access_token) return
      const response = await fetch('/api/coaches', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'حدثت مشكلة في تحميل المدربين.')
        return
      }
      setCoaches(data.data ?? [])
    }
    fetchCoaches()
  }, [session])

  const handleAddCoach = async () => {
    if (!session?.access_token) return
    const response = await fetch('/api/coaches', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        user_id: session.user.id,
        specialties: ['General Fitness'],
        certification,
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في إضافة المدرب.')
      return
    }
    setCoaches((prev) => [...prev, data.data[0]])
  }

  const handleDeleteCoach = async (coachId: string) => {
    if (!session?.access_token) return

    const response = await fetch(`/api/coaches?id=${coachId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    })

    if (!response.ok) {
      const data = await response.json()
      setError(data.error || 'فشل في حذف المدرب.')
      return
    }

    setCoaches((prev) => prev.filter((coach) => coach.id !== coachId))
  }

  const handleUpdateCoach = async (coachId: string, currentCertification: string) => {
    if (!session?.access_token) return

    const newCertification = window.prompt('أدخل الشهادة الجديدة للمدرب', currentCertification)
    if (!newCertification) return

    const response = await fetch('/api/coaches', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        id: coachId,
        certification: newCertification,
        specialties: ['General Fitness'],
      }),
    })

    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في تحديث بيانات المدرب.')
      return
    }

    setCoaches((prev) => prev.map((coach) => (coach.id === coachId ? { ...coach, certification: newCertification } : coach)))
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
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">قائمة المدربين</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">إدارة فريق المدربين والتخصصات.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-[minmax(180px,_1fr)_auto]">
                <Input value={certification} onChange={(e) => setCertification(e.target.value)} placeholder="الشهادة" />
                <Button onClick={handleAddCoach}>إضافة مدرب</Button>
              </div>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <div className="grid gap-4">
              {coaches.length ? (
                coaches.map((coach) => (
                  <div key={coach.id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{coach.users.full_name}</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{coach.users.email}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700 dark:bg-yellow-900/25 dark:text-yellow-200">
                          ⭐ {coach.rating}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <p className="text-sm text-slate-600 dark:text-slate-300">الشهادة: {coach.certification}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        التخصصات: {coach.specialties.join(', ')}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleUpdateCoach(coach.id, coach.certification)}>
                        تحديث الشهادة
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-300 dark:hover:bg-red-950" onClick={() => handleDeleteCoach(coach.id)}>
                        حذف المدرب
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-600 dark:text-slate-300">لا يوجد مدربون حتى الآن.</p>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
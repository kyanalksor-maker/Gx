'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type ClassPayload = {
  id: string
  title: string
  description: string
  capacity: number
  schedule: string
  location: string
  status: string
  coaches?: { certification: string }
}

export default function ClassesPage() {
  const { session } = useAuth()
  const [classes, setClasses] = useState<ClassPayload[]>([])
  const [error, setError] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [capacity, setCapacity] = useState('')
  const [schedule, setSchedule] = useState('')
  const [location, setLocation] = useState('')

  useEffect(() => {
    const fetchClasses = async () => {
      if (!session?.access_token) return
      const response = await fetch('/api/classes', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'حدثت مشكلة في تحميل الدورات.')
        return
      }
      setClasses(data.data ?? [])
    }
    fetchClasses()
  }, [session])

  const handleAddClass = async () => {
    if (!session?.access_token) return
    const response = await fetch('/api/classes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        title,
        description,
        capacity: parseInt(capacity),
        schedule,
        location,
        coach_id: null, // Will be assigned later
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في إضافة الدورة.')
      return
    }
    setClasses((prev) => [...prev, data.data[0]])
    setTitle('')
    setDescription('')
    setCapacity('')
    setSchedule('')
    setLocation('')
  }

  const handleClassStatus = async (classId: string, currentStatus: string) => {
    if (!session?.access_token) return
    const nextStatus = currentStatus === 'scheduled' ? 'completed' : 'cancelled'

    const response = await fetch('/api/classes', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ id: classId, status: nextStatus }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في تحديث حالة الدورة.')
      return
    }

    setClasses((prev) => prev.map((classItem) => (classItem.id === classId ? { ...classItem, status: nextStatus } : classItem)))
  }

  const handleDeleteClass = async (classId: string) => {
    if (!session?.access_token) return
    const response = await fetch(`/api/classes?id=${classId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    })

    if (!response.ok) {
      const data = await response.json()
      setError(data.error || 'فشل في حذف الدورة.')
      return
    }
    setClasses((prev) => prev.filter((classItem) => classItem.id !== classId))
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
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">جدولة الدورات</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">إدارة الدورات التدريبية والحجوزات.</p>
              </div>
              <Button variant="outline">إضافة دورة جديدة</Button>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">إضافة دورة جديدة</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="عنوان الدورة" />
              <Input value={capacity} onChange={(e) => setCapacity(e.target.value)} type="number" placeholder="السعة" />
              <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="المكان" />
              <Input value={schedule} onChange={(e) => setSchedule(e.target.value)} placeholder="الجدول الزمني" className="sm:col-span-2" />
              <Button onClick={handleAddClass} className="sm:col-span-2 lg:col-span-3">إضافة الدورة</Button>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">الدورات الحالية</h2>
            <div className="grid gap-4">
              {classes.length ? (
                classes.map((classItem) => (
                  <div key={classItem.id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{classItem.title}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{classItem.description}</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        classItem.status === 'scheduled'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/25 dark:text-green-200'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-900/25 dark:text-gray-200'
                      }`}>
                        {classItem.status === 'scheduled' ? 'مجدولة' : classItem.status}
                      </span>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <p className="text-sm text-slate-600 dark:text-slate-300">السعة: {classItem.capacity}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">المكان: {classItem.location}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">الجدول: {classItem.schedule}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleClassStatus(classItem.id, classItem.status)}>
                        {classItem.status === 'scheduled' ? 'إنهاء الدورة' : 'إلغاء الدورة'}
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-300 dark:hover:bg-red-950" onClick={() => handleDeleteClass(classItem.id)}>
                        حذف الدورة
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-600 dark:text-slate-300">لا توجد دورات حتى الآن.</p>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
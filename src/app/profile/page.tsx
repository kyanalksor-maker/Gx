'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type ProfileData = {
  id: string
  email: string
  full_name: string
  phone: string
  role: string
}

export default function ProfilePage() {
  const { session, user } = useAuth()
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      setProfile({
        id: user.id,
        email: user.email || '',
        full_name: user.user_metadata?.full_name || '',
        phone: user.user_metadata?.phone || '',
        role: user.user_metadata?.role || 'member',
      })
      setFullName(user.user_metadata?.full_name || '')
      setPhone(user.user_metadata?.phone || '')
    }
  }, [user])

  const handleUpdateProfile = async () => {
    if (!session?.access_token) return
    const response = await fetch('/api/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        full_name: fullName,
        phone,
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في تحديث الملف الشخصي.')
      return
    }
    setSuccess('تم تحديث الملف الشخصي بنجاح.')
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
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">الملف الشخصي</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">إدارة معلوماتك الشخصية والحساب.</p>
              </div>
            </div>
            {success && <p className="mt-4 text-sm text-green-600">{success}</p>}
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          {profile && (
            <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
              <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">معلومات الحساب</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">البريد الإلكتروني</label>
                  <Input value={profile.email} disabled className="mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">الاسم الكامل</label>
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">رقم الهاتف</label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">الدور</label>
                  <Input value={profile.role} disabled className="mt-1" />
                </div>
              </div>
              <Button onClick={handleUpdateProfile} className="mt-4">تحديث الملف الشخصي</Button>
            </section>
          )}

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">إعدادات الأمان</h2>
            <div className="grid gap-4">
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">تغيير كلمة المرور</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">تحديث كلمة المرور لحسابك.</p>
                <Button className="mt-4" variant="outline">تغيير كلمة المرور</Button>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">المصادقة الثنائية</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">تفعيل المصادقة الثنائية لأمان إضافي.</p>
                <Button className="mt-4" variant="outline">إدارة المصادقة الثنائية</Button>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">نشاط الحساب</h2>
            <div className="grid gap-4">
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">سجل الدخول</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">عرض آخر مرات تسجيل الدخول.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">الأجهزة المتصلة</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">إدارة الأجهزة المتصلة بحسابك.</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
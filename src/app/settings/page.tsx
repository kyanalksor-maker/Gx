'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

export default function SettingsPage() {
  const { session } = useAuth()
  const [gymName, setGymName] = useState('Fitness Club')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSaveSettings = async () => {
    if (!session?.access_token) return
    const response = await fetch('/api/settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        gym_name: gymName,
        email,
        phone,
        address,
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في حفظ الإعدادات.')
      return
    }
    setSuccess('تم حفظ الإعدادات بنجاح.')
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
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">إعدادات النظام</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">إدارة إعدادات الجيم والنظام العام.</p>
              </div>
            </div>
            {success && <p className="mt-4 text-sm text-green-600">{success}</p>}
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">معلومات الجيم</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input value={gymName} onChange={(e) => setGymName(e.target.value)} placeholder="اسم الجيم" />
              <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="البريد الإلكتروني" />
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="رقم الهاتف" />
              <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="العنوان" />
            </div>
            <Button onClick={handleSaveSettings} className="mt-4">حفظ الإعدادات</Button>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">إعدادات الاشتراكات</h2>
            <div className="grid gap-4">
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">خطط الاشتراك</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">إدارة خطط الاشتراك والأسعار.</p>
                <Button className="mt-4" variant="outline">إدارة الخطط</Button>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">سياسات الدفع</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">إعداد سياسات الدفع والخصومات.</p>
                <Button className="mt-4" variant="outline">إدارة السياسات</Button>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">إعدادات النظام</h2>
            <div className="grid gap-4">
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">النسخ الاحتياطي</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">إنشاء نسخ احتياطية من البيانات.</p>
                <Button className="mt-4" variant="outline">إنشاء نسخة احتياطية</Button>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">إدارة المستخدمين</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">إدارة المستخدمين والصلاحيات.</p>
                <Button className="mt-4" variant="outline">إدارة المستخدمين</Button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
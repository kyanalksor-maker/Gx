'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type SubscriptionPayload = {
  id: string
  member_id: string
  plan_name: string
  price: number
  start_date: string
  end_date: string
  status: string
}

export default function SubscriptionsPage() {
  const { session } = useAuth()
  const [subscriptions, setSubscriptions] = useState<SubscriptionPayload[]>([])
  const [error, setError] = useState<string | null>(null)
  const [planName, setPlanName] = useState('Basic Monthly')
  const [price, setPrice] = useState('')

  useEffect(() => {
    const fetchSubscriptions = async () => {
      if (!session?.access_token) return
      const response = await fetch('/api/subscriptions', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'حدثت مشكلة في تحميل الاشتراكات.')
        return
      }
      setSubscriptions(data.data ?? [])
    }
    fetchSubscriptions()
  }, [session])

  const handleAddSubscription = async () => {
    if (!session?.access_token) return
    const response = await fetch('/api/subscriptions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        member_id: 'sample-member-id',
        plan_name: planName,
        price: parseFloat(price),
        start_date: new Date().toISOString().split('T')[0],
        end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في إضافة الاشتراك.')
      return
    }
    setSubscriptions((prev) => [...prev, data.data[0]])
  }

  const handleCancelSubscription = async (id: string) => {
    if (!session?.access_token) return

    const response = await fetch('/api/subscriptions', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ id, status: 'cancelled' }),
    })

    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في إلغاء الاشتراك.')
      return
    }

    setSubscriptions((prev) => prev.map((subscription) => (subscription.id === id ? { ...subscription, status: 'cancelled' } : subscription)))
  }

  const handleDeleteSubscription = async (id: string) => {
    if (!session?.access_token) return
    const response = await fetch(`/api/subscriptions?id=${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    })

    if (!response.ok) {
      const data = await response.json()
      setError(data.error || 'فشل في حذف الاشتراك.')
      return
    }

    setSubscriptions((prev) => prev.filter((subscription) => subscription.id !== id))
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
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">إدارة الاشتراكات</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">إدارة خطط الاشتراك والتجديدات.</p>
              </div>
              <Button variant="outline">إضافة اشتراك جديد</Button>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">إضافة اشتراك جديد</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <Input value={planName} onChange={(e) => setPlanName(e.target.value)} placeholder="اسم الخطة" />
              <Input value={price} onChange={(e) => setPrice(e.target.value)} type="number" placeholder="السعر" />
              <Button onClick={handleAddSubscription}>إضافة الاشتراك</Button>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">الاشتراكات الحالية</h2>
            <div className="grid gap-4">
              {subscriptions.length ? (
                subscriptions.map((subscription) => (
                  <div key={subscription.id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{subscription.plan_name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">عضو {subscription.member_id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-brand-600">${subscription.price}</span>
                        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          subscription.status === 'active'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/25 dark:text-green-200'
                            : 'bg-gray-100 text-gray-700 dark:bg-gray-900/25 dark:text-gray-200'
                        }`}>
                          {subscription.status === 'active' ? 'نشط' : subscription.status}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        تاريخ البداية: {new Date(subscription.start_date).toLocaleDateString('ar-EG')}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        تاريخ النهاية: {new Date(subscription.end_date).toLocaleDateString('ar-EG')}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleCancelSubscription(subscription.id)}>
                        إلغاء الاشتراك
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-300 dark:hover:bg-red-950" onClick={() => handleDeleteSubscription(subscription.id)}>
                        حذف الاشتراك
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-600 dark:text-slate-300">لا توجد اشتراكات حتى الآن.</p>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type NotificationPayload = {
  id: string
  title: string
  message: string
  type: string
  user_id: string
  created_at: string
  read: boolean
}

export default function NotificationsPage() {
  const { session } = useAuth()
  const [notifications, setNotifications] = useState<NotificationPayload[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const role = session?.user.user_metadata?.role as string | undefined
  const canSendNotification = role === 'admin' || role === 'super_admin'

  useEffect(() => {
    const fetchNotifications = async () => {
      if (!session?.access_token) return
      const response = await fetch('/api/notifications', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const result = await response.json()
      if (!response.ok) {
        setError(result.error || 'حدثت مشكلة في تحميل الإشعارات.')
        return
      }
      setNotifications(Array.isArray(result.data) ? result.data : [])
    }
    fetchNotifications()
  }, [session])

  const markAsRead = async (id: string) => {
    if (!session?.access_token) return
    const response = await fetch(`/api/notifications/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ read: true }),
    })
    if (response.ok) {
      setNotifications((prev) =>
        prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
      )
    }
  }

  const sendBulkNotification = async (recipients: string) => {
    if (!session?.access_token) return
    if (!canSendNotification) {
      setError('ليس لديك صلاحية لإرسال الإشعارات.')
      return
    }

    setLoading(true)
    setError(null)

    const response = await fetch('/api/notifications/bulk', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        title: recipients === 'all_members' ? 'إشعار مهم للأعضاء' : 'إشعار مهم للمدربين',
        message: recipients === 'all_members' 
          ? 'يرجى التحقق من آخر التحديثات والعروض الخاصة.' 
          : 'يرجى مراجعة الجدول الجديد للفصول.',
        type: 'info',
        recipients,
      }),
    })

    const data = await response.json()
    setLoading(false)

    if (response.ok) {
      alert(`تم إرسال الإشعار بنجاح إلى ${data.count} مستخدم`)
    } else {
      setError(data.error || 'فشل إرسال الإشعار')
    }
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
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">مركز الإشعارات</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">إدارة الإشعارات والرسائل للأعضاء والمدربين.</p>
              </div>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">الإشعارات الحديثة</h2>
            <div className="grid gap-4">
              {notifications.length ? (
                notifications.map((notification) => (
                  <div key={notification.id} className={`rounded-3xl border p-5 ${
                    notification.read
                      ? 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
                      : 'border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-brand-900/25'
                  }`}>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{notification.title}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{notification.message}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          notification.type === 'info'
                            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/25 dark:text-blue-200'
                            : notification.type === 'warning'
                            ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/25 dark:text-yellow-200'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/25 dark:text-red-200'
                        }`}>
                          {notification.type === 'info' ? 'معلومات' : notification.type === 'warning' ? 'تحذير' : 'خطأ'}
                        </span>
                        {!notification.read && (
                          <Button size="sm" onClick={() => markAsRead(notification.id)}>
                            وضع علامة كمقروء
                          </Button>
                        )}
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                      {new Date(notification.created_at).toLocaleString('ar-EG')}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-slate-600 dark:text-slate-300">لا توجد إشعارات حتى الآن.</p>
              )}
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">إرسال إشعار جماعي</h2>
            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
            {canSendNotification ? (
              <div className="grid gap-4">
                <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">إشعار لجميع الأعضاء</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">إرسال إشعار إلى جميع الأعضاء النشطين.</p>
                  <Button
                    className="mt-4"
                    disabled={loading}
                    onClick={() => sendBulkNotification('all_members')}
                  >
                    {loading ? 'جاري الإرسال...' : 'إرسال'}
                  </Button>
                </div>
                <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">إشعار للمدربين</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">إرسال إشعار إلى جميع المدربين.</p>
                  <Button
                    className="mt-4"
                    disabled={loading}
                    onClick={() => sendBulkNotification('all_coaches')}
                  >
                    {loading ? 'جاري الإرسال...' : 'إرسال'}
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                ليس لديك صلاحية إرسال إشعارات. هذه الأداة متاحة فقط للالمدراء.
              </p>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
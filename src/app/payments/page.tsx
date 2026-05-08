'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type PaymentPayload = {
  id: string
  member_id: string
  amount: number
  method: string
  status: string
  reference: string
  paid_at: string | null
}

export default function PaymentsPage() {
  const { session } = useAuth()
  const [payments, setPayments] = useState<PaymentPayload[]>([])
  const [error, setError] = useState<string | null>(null)
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('cash')

  useEffect(() => {
    const fetchPayments = async () => {
      if (!session?.access_token) return
      const response = await fetch('/api/payments', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'حدثت مشكلة في تحميل المدفوعات.')
        return
      }
      setPayments(data.data ?? [])
    }
    fetchPayments()
  }, [session])

  const handleAddPayment = async () => {
    if (!session?.access_token) return
    const response = await fetch('/api/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        member_id: 'sample-member-id',
        amount: parseFloat(amount),
        method,
        reference: `PAY-${Date.now()}`,
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في تسجيل الدفعة.')
      return
    }
    setPayments((prev) => [data.data[0], ...prev])
  }

  const handleDeletePayment = async (id: string) => {
    if (!session?.access_token) return
    const response = await fetch(`/api/payments?id=${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    })

    if (!response.ok) {
      const data = await response.json()
      setError(data.error || 'فشل في حذف الدفعة.')
      return
    }

    setPayments((prev) => prev.filter((payment) => payment.id !== id))
  }

  const handleUpdatePaymentStatus = async (id: string, currentStatus: string) => {
    if (!session?.access_token) return
    const nextStatus = currentStatus === 'completed' ? 'pending' : 'completed'

    const response = await fetch('/api/payments', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ id, status: nextStatus }),
    })

    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في تحديث حالة الدفعة.')
      return
    }

    setPayments((prev) => prev.map((payment) => (payment.id === id ? { ...payment, status: nextStatus } : payment)))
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
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">إدارة المدفوعات</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">تتبع المدفوعات والفواتير والإيرادات.</p>
              </div>
              <Button variant="outline">إنشاء فاتورة</Button>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">تسجيل دفعة جديدة</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <Input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="المبلغ" />
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="cash">نقدي</option>
                <option value="credit_card">بطاقة ائتمان</option>
                <option value="bank_transfer">تحويل بنكي</option>
              </select>
              <Button onClick={handleAddPayment}>تسجيل الدفعة</Button>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">سجل المدفوعات</h2>
            <div className="grid gap-4">
              {payments.length ? (
                payments.map((payment) => (
                  <div key={payment.id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">عضو {payment.member_id}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">المرجع: {payment.reference}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-brand-600">${payment.amount}</span>
                        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          payment.status === 'completed'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/25 dark:text-green-200'
                            : payment.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/25 dark:text-yellow-200'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/25 dark:text-red-200'
                        }`}>
                          {payment.status === 'completed' ? 'مكتمل' : payment.status === 'pending' ? 'معلق' : 'فاشل'}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <p className="text-sm text-slate-600 dark:text-slate-300">طريقة الدفع: {payment.method}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        تاريخ الدفع: {payment.paid_at ? new Date(payment.paid_at).toLocaleString('ar-EG') : 'غير محدد'}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleUpdatePaymentStatus(payment.id, payment.status)}>
                        {payment.status === 'completed' ? 'وضع في انتظار' : 'تأكيد الدفع'}
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-300 dark:hover:bg-red-950" onClick={() => handleDeletePayment(payment.id)}>
                        حذف الدفعة
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-600 dark:text-slate-300">لا توجد مدفوعات حتى الآن.</p>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
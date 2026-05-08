'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'

type MemberPayload = {
  id: string
  membership_level: string
  join_date: string
  status: string
  users: { full_name: string; email: string }
}

export default function MembersPage() {
  const { session } = useAuth()
  const [members, setMembers] = useState<MemberPayload[]>([])
  const [error, setError] = useState<string | null>(null)
  const [membershipLevel, setMembershipLevel] = useState('Gold')
  const [memberEmail, setMemberEmail] = useState('')

  useEffect(() => {
    const fetchMembers = async () => {
      if (!session?.access_token) return
      const response = await fetch('/api/members', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'حدثت مشكلة في تحميل الأعضاء.')
        return
      }
      setMembers(data.data ?? [])
    }
    fetchMembers()
  }, [session])

  const handleAddMember = async () => {
    if (!session?.access_token) return
    const response = await fetch('/api/members', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        user_id: session.user.id,
        membership_level: membershipLevel,
        join_date: new Date().toISOString(),
        status: 'active',
        next_payment_due: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في إضافة العضو.')
      return
    }
    setMembers((prev) => [...prev, data.data[0]])
  }

  const handleToggleMemberStatus = async (memberId: string, currentStatus: string) => {
    if (!session?.access_token) return
    const nextStatus = currentStatus === 'active' ? 'paused' : 'active'

    const response = await fetch('/api/members', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ id: memberId, status: nextStatus }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'فشل في تحديث حالة العضو.')
      return
    }
    setMembers((prev) => prev.map((member) => (member.id === memberId ? { ...member, status: nextStatus } : member)))
  }

  const handleDeleteMember = async (memberId: string) => {
    if (!session?.access_token) return

    const response = await fetch(`/api/members?id=${memberId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    })

    if (!response.ok) {
      const data = await response.json()
      setError(data.error || 'فشل في حذف العضو.')
      return
    }
    setMembers((prev) => prev.filter((member) => member.id !== memberId))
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
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">قائمة الأعضاء</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">إدارة ملف الأعضاء ومتابعة اشتراكاتهم.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-[minmax(180px,_1fr)_auto]">
                <Input value={memberEmail} onChange={(e) => setMemberEmail(e.target.value)} placeholder="البريد الإلكتروني للعضو" />
                <Button onClick={handleAddMember}>إضافة عضو</Button>
              </div>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <div className="grid gap-4">
              {members.length ? (
                members.map((member) => (
                  <div key={member.id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{member.users?.full_name ?? 'عضو'}</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{member.users?.email ?? 'غير متوفر'}</p>
                      </div>
                      <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700 dark:bg-brand-900/25 dark:text-brand-200">{member.status}</span>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <p className="text-sm text-slate-600 dark:text-slate-300">نوع الاشتراك: {member.membership_level}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">تاريخ الاشتراك: {new Date(member.join_date).toLocaleDateString('ar-EG')}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleToggleMemberStatus(member.id, member.status)}>
                        {member.status === 'active' ? 'إيقاف العضو' : 'تنشيط العضو'}
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-300 dark:hover:bg-red-950" onClick={() => handleDeleteMember(member.id)}>
                        حذف العضو
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-600 dark:text-slate-300">لا يوجد أعضاء حتى الآن.</p>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

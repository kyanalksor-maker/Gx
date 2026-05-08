'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'

export default function LoginPage() {
  const router = useRouter()
  const { signIn, isLoading, error, session } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (!isLoading && session?.access_token) {
      router.replace('/dashboard')
    }
  }, [session, isLoading, router])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { error } = await signIn(email, password)
    if (!error) {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 py-16">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-white/95 p-10 shadow-2xl shadow-slate-900/20 backdrop-blur-xl dark:bg-slate-900/95">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.25em] text-blue-600">ترحيب بعودتك</p>
          <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">تسجيل الدخول</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">أدخل بيانات حسابك للوصول إلى لوحة الإدارة.</p>
        </div>
        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">البريد الإلكتروني</label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="example@gx.com" required />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">كلمة المرور</label>
            <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••••" required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'جارٍ تسجيل الدخول...' : 'دخول'}
          </Button>
        </form>
        <div className="mt-6 flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/auth/forgot-password" className="font-medium text-blue-600 hover:text-blue-700">
            نسيت كلمة المرور؟
          </Link>
          <Link href="/auth/register" className="font-semibold text-slate-900 hover:text-blue-600 dark:text-white">
            إنشاء حساب جديد
          </Link>
        </div>
      </div>
    </div>
  )
}

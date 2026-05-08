'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'

export default function RegisterPage() {
  const router = useRouter()
  const { session, signUp, isLoading, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')

  useEffect(() => {
    if (!isLoading && session?.access_token) {
      router.replace('/dashboard')
    }
  }, [session, isLoading, router])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { error } = await signUp(email, password, fullName)
    if (!error) {
      router.push('/auth/login')
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 py-16">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-white/95 p-10 shadow-2xl shadow-slate-900/20 backdrop-blur-xl dark:bg-slate-900/95">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.25em] text-blue-600">انطلق بإدارة متطورة</p>
          <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">إنشاء حساب جديد</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">سجل حسابًا جديدًا وابدأ إدارة صالتك الرياضية الآن.</p>
        </div>
        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">الاسم الكامل</label>
            <Input value={fullName} onChange={(e) => setFullName(e.target.value)} type="text" placeholder="الاسم الكامل" required />
          </div>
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
            {isLoading ? 'جارٍ إنشاء الحساب...' : 'سجل الآن'}
          </Button>
        </form>
        <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
          <span>لديك حساب؟ </span>
          <Link href="/auth/login" className="font-semibold text-slate-900 hover:text-blue-600 dark:text-white">
            سجل الدخول
          </Link>
        </div>
      </div>
    </div>
  )
}

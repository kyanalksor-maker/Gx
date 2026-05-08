'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { supabase } from '@/lib/supabase'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/login`,
    })
    setMessage(error ? error.message : 'تم إرسال رابط إعادة التعيين إلى بريدك.')
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-100 py-16 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-md rounded-3xl bg-white p-10 shadow-soft dark:bg-slate-900">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">استعادة كلمة المرور</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">أدخل بريدك الإلكتروني وسنرسل لك رابطًا لإعادة تعيين كلمة المرور.</p>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">البريد الإلكتروني</label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="example@gx.com" required />
          </div>
          {message && <p className="text-sm text-brand-600">{message}</p>}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'جارٍ الإرسال...' : 'إرسال الرابط'}
          </Button>
        </form>
        <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
          <Link href="/auth/login" className="font-semibold text-brand-600 hover:text-brand-700">العودة لتسجيل الدخول</Link>
        </div>
      </div>
    </div>
  )
}

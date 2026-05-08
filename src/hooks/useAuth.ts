'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { User, Session } from '@supabase/supabase-js'

function formatAuthError(message: string) {
  const normalized = message.toLowerCase()
  if (normalized.includes('invalid login credentials') || normalized.includes('invalid email or password')) {
    return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
  }
  if (normalized.includes('password should be at least')) {
    return 'كلمة المرور قصيرة جداً. استخدم 6 أحرف أو أكثر.'
  }
  if (normalized.includes('user already registered') || normalized.includes('duplicate') || normalized.includes('already exists')) {
    return 'هذا البريد الإلكتروني مستخدم بالفعل.'
  }
  if (normalized.includes('missing credentials')) {
    return 'الرجاء إدخال البريد الإلكتروني وكلمة المرور.'
  }
  return message
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const session = supabase.auth.getSession().then((response) => {
      setSession(response.data.session)
      setUser(response.data.session?.user ?? null)
      setIsLoading(false)
    })

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const signIn = async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    setIsLoading(false)
    if (error) {
      setError(formatAuthError(error.message))
    }
    return { data, error }
  }

  const signUp = async (email: string, password: string, full_name: string) => {
    setIsLoading(true)
    setError(null)
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, full_name, role: 'member' }),
    })

    const result = await response.json()
    setIsLoading(false)

    if (!response.ok) {
      setError(formatAuthError(result.error || 'حدث خطأ أثناء إنشاء الحساب.'))
      return { data: null, error: new Error(result.error || 'Registration failed') }
    }

    return { data: result.user, error: null }
  }

  const signOut = async () => {
    setIsLoading(true)
    await supabase.auth.signOut()
    setUser(null)
    setSession(null)
    setIsLoading(false)
  }

  return {
    user,
    session,
    isLoading,
    error,
    signIn,
    signUp,
    signOut,
    setError,
  }
}

'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

export function RedirectIfAuthenticated() {
  const { session, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && session?.access_token) {
      router.replace('/dashboard')
    }
  }, [session, isLoading, router])

  return null
}

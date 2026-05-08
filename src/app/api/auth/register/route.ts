import { NextRequest, NextResponse } from 'next/server'
import { serverSupabase } from '@/lib/server'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { email, password, full_name, role } = body
  const normalizedRole = role || 'member'

  if (!email || !password || !full_name) {
    return NextResponse.json({ error: 'الرجاء إدخال البريد الإلكتروني، كلمة المرور، والاسم الكامل.' }, { status: 400 })
  }

  const { data: userData, error: authError } = await serverSupabase.auth.admin.createUser({
    email,
    password,
    user_metadata: { full_name, role: normalizedRole },
    email_confirm: true,
  })

  if (authError) {
    const message = authError.message.toLowerCase()
    if (message.includes('duplicate') || message.includes('already exists') || message.includes('user already registered')) {
      return NextResponse.json({ error: 'هذا البريد الإلكتروني مستخدم بالفعل.' }, { status: 400 })
    }
    return NextResponse.json({ error: authError.message }, { status: 500 })
  }

  await serverSupabase.from('users').insert({
    id: userData.user?.id,
    email,
    full_name,
    role: normalizedRole,
    status: 'active',
  })

  return NextResponse.json({ user: userData.user })
}

import { NextRequest, NextResponse } from 'next/server'
import { serverSupabase, verifyAuth } from '@/lib/server'

export async function GET(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  const user = await verifyAuth(token)

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const [members, coaches, classesRes, payments, attendance] = await Promise.all([
    serverSupabase.from('members').select('*'),
    serverSupabase.from('coaches').select('*'),
    serverSupabase.from('classes').select('*'),
    serverSupabase.from('payments').select('amount'),
    serverSupabase.from('attendance').select('*').order('checkin_at', { ascending: false }).limit(5),
  ])

  const revenue = payments.data?.reduce((sum, payment) => sum + Number(payment.amount || 0), 0)

  return NextResponse.json({
    totalMembers: members.data?.length ?? 0,
    totalCoaches: coaches.data?.length ?? 0,
    totalClasses: classesRes.data?.length ?? 0,
    revenue,
    recentAttendance: attendance.data ?? [],
  })
}

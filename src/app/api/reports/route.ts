import { NextRequest, NextResponse } from 'next/server'
import { serverSupabase, verifyAuth } from '@/lib/server'

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    const user = await verifyAuth(token)
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // Get total members
    const { count: totalMembers } = await serverSupabase
      .from('members')
      .select('*', { count: 'exact', head: true })

    // Get total revenue
    const { data: payments } = await serverSupabase
      .from('payments')
      .select('amount')
      .eq('status', 'completed')

    const totalRevenue = payments?.reduce((sum: number, payment: { amount: number }) => sum + payment.amount, 0) || 0

    // Get active subscriptions
    const { count: activeSubscriptions } = await serverSupabase
      .from('subscriptions')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active')

    // Get attendance rate (simplified calculation)
    const { count: totalAttendance } = await serverSupabase
      .from('attendance')
      .select('*', { count: 'exact', head: true })

    const attendanceRate = totalMembers ? Math.round(((totalAttendance || 0) / totalMembers) * 100) : 0

    const reportData = {
      totalMembers: totalMembers || 0,
      totalRevenue,
      activeSubscriptions: activeSubscriptions || 0,
      attendanceRate,
    }

    return NextResponse.json({ data: reportData })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
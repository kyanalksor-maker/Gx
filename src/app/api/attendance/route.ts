import { NextRequest, NextResponse } from 'next/server'
import { serverSupabase, verifyAuth } from '@/lib/server'

export async function GET(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  const user = await verifyAuth(token)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await serverSupabase.from('attendance').select('*').order('checkin_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ data })
}

export async function POST(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  const user = await verifyAuth(token)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { member_id, class_id, status } = body

  const { data, error } = await serverSupabase.from('attendance').insert([
    {
      member_id,
      class_id,
      status,
      checkin_at: new Date().toISOString(),
    },
  ])

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ data })
}

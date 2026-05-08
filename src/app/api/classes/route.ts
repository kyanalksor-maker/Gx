import { NextRequest, NextResponse } from 'next/server'
import { serverSupabase, verifyAuth } from '@/lib/server'

export async function GET(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  const user = await verifyAuth(token)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await serverSupabase.from('classes').select('*, coaches!inner(id, certification)')
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ data })
}

export async function POST(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  const user = await verifyAuth(token)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { title, description, coach_id, capacity, schedule, location } = body

  const { data, error } = await serverSupabase.from('classes').insert([
    {
      title,
      description,
      coach_id,
      capacity,
      schedule,
      location,
      status: 'scheduled',
    },
  ])

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ data })
}

export async function PATCH(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  const user = await verifyAuth(token)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { id, status } = body
  if (!id) return NextResponse.json({ error: 'Missing class id' }, { status: 400 })

  const { data, error } = await serverSupabase.from('classes').update({ status }).eq('id', id).select()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ data })
}

export async function DELETE(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  const user = await verifyAuth(token)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const id = new URL(request.url).searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing class id' }, { status: 400 })

  const { data, error } = await serverSupabase.from('classes').delete().eq('id', id).select()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ data })
}

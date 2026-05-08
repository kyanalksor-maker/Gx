import { NextRequest, NextResponse } from 'next/server'
import { serverSupabase, verifyAuth } from '@/lib/server'

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    const user = await verifyAuth(token)
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data, error } = await serverSupabase
      .from('gym_settings')
      .select('*')
      .single()

    if (error && error.code !== 'PGRST116') { // PGRST116 is "not found"
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data: data || {} })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    const user = await verifyAuth(token)
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const { gym_name, email, phone, address } = body

    // First check if settings exist
    const { data: existing } = await serverSupabase
      .from('gym_settings')
      .select('id')
      .single()

    let result
    if (existing) {
      // Update existing
      result = await serverSupabase
        .from('gym_settings')
        .update({
          gym_name,
          email,
          phone,
          address,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
        .select()
    } else {
      // Insert new
      result = await serverSupabase
        .from('gym_settings')
        .insert({
          gym_name,
          email,
          phone,
          address,
        })
        .select()
    }

    if (result.error) {
      return NextResponse.json({ error: result.error.message }, { status: 500 })
    }

    return NextResponse.json({ data: result.data })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
import { NextRequest, NextResponse } from 'next/server'
import { serverSupabase, verifyAuth } from '@/lib/server'

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    const user = await verifyAuth(token)
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // Check if user is admin
    const { data: userData, error: userError } = await serverSupabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (userError || !userData || userData.role !== 'admin' && userData.role !== 'super_admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 })
    }

    const body = await request.json()
    const { title, message, type, recipients } = body

    if (!title || !message || !recipients) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Get recipients based on type
    let recipientIds: string[] = []

    if (recipients === 'all_members') {
      const { data: members } = await serverSupabase
        .from('members')
        .select('user_id')
        .eq('status', 'active')

      recipientIds = members?.map(m => m.user_id) || []
    } else if (recipients === 'all_coaches') {
      const { data: coaches } = await serverSupabase
        .from('coaches')
        .select('user_id')

      recipientIds = coaches?.map(c => c.user_id) || []
    } else if (Array.isArray(recipients)) {
      recipientIds = recipients
    }

    if (recipientIds.length === 0) {
      return NextResponse.json({ error: 'No recipients found' }, { status: 400 })
    }

    // Create notifications for all recipients
    const notifications = recipientIds.map(recipientId => ({
      user_id: recipientId,
      title,
      message,
      type: type || 'info',
      read: false,
    }))

    const { data, error } = await serverSupabase
      .from('notifications')
      .insert(notifications)
      .select()

    if (error) {
      console.error('Bulk notification error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, count: data?.length || 0 })
  } catch (error) {
    console.error('Bulk notification error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

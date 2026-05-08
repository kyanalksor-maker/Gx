export type RoleName = 'super_admin' | 'admin' | 'coach' | 'reception' | 'member'

export type UserAccount = {
  id: string
  email: string
  phone: string | null
  full_name: string
  role: RoleName
  avatar_url: string | null
  status: 'active' | 'inactive'
  created_at: string
}

export type MemberRecord = {
  id: string
  user_id: string
  membership_level: string
  join_date: string
  status: 'active' | 'paused' | 'cancelled'
  next_payment_due: string | null
}

export type CoachRecord = {
  id: string
  user_id: string
  specialties: string[]
  certification: string
  rating: number
}

export type GymClass = {
  id: string
  title: string
  description: string
  coach_id: string
  capacity: number
  schedule: string
  location: string
  status: 'scheduled' | 'completed' | 'cancelled'
}

export type BookingRecord = {
  id: string
  member_id: string
  class_id: string
  status: 'confirmed' | 'cancelled' | 'waitlist'
  created_at: string
}

export type SubscriptionRecord = {
  id: string
  member_id: string
  plan_name: string
  price: number
  start_date: string
  end_date: string
  status: 'active' | 'expired' | 'cancelled'
}

export type PaymentRecord = {
  id: string
  member_id: string
  amount: number
  method: string
  status: 'pending' | 'completed' | 'failed'
  reference: string
  paid_at: string | null
}

export type AttendanceRecord = {
  id: string
  member_id: string
  class_id: string | null
  checkin_at: string
  status: 'present' | 'absent' | 'late'
}

export type WorkoutPlan = {
  id: string
  member_id: string
  coach_id: string
  title: string
  notes: string
  created_at: string
}

export type NutritionPlan = {
  id: string
  member_id: string
  coach_id: string
  title: string
  notes: string
  created_at: string
}

export type NotificationRecord = {
  id: string
  user_id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  created_at: string
}

-- Insert default gym settings
INSERT INTO gym_settings (key, value) VALUES
  ('gym_name', 'Gx Fitness Center'),
  ('gym_address', '123 Fitness Street, Gym City, GC 12345'),
  ('gym_phone', '(555) 123-4567'),
  ('gym_email', 'info@gx.com'),
  ('opening_hours', 'Mon-Fri: 5:00 AM - 11:00 PM, Sat-Sun: 6:00 AM - 10:00 PM'),
  ('membership_plans', 'Basic: $29/month, Premium: $49/month, VIP: $79/month'),
  ('max_capacity', '50'),
  ('timezone', 'UTC+3');

-- Insert sample users (passwords will be set via auth)
-- Note: These users need to be created through Supabase Auth first
-- This is just for reference - actual user creation should be done through the app

-- Sample members data (assuming users exist)
-- INSERT INTO members (user_id, membership_level, join_date, status, next_payment_due) VALUES
--   ('user-id-1', 'Premium', '2024-01-15', 'active', '2024-02-15'),
--   ('user-id-2', 'Basic', '2024-02-01', 'active', '2024-03-01');

-- Sample coaches data
-- INSERT INTO coaches (user_id, specialties, certification, rating) VALUES
--   ('coach-user-id-1', ARRAY['Strength Training', 'Weight Loss'], 'NSCA-CSCS', 4.8),
--   ('coach-user-id-2', ARRAY['Yoga', 'Pilates'], 'RYT-500', 4.9);

-- Sample classes
INSERT INTO classes (title, description, capacity, schedule, location, status) VALUES
  ('Morning Strength Training', 'Full body strength training session', 15, 'Mon, Wed, Fri 7:00 AM - 8:00 AM', 'Main Gym', 'scheduled'),
  ('Evening Yoga', 'Relaxing yoga session for all levels', 20, 'Tue, Thu 6:00 PM - 7:00 PM', 'Studio A', 'scheduled'),
  ('HIIT Cardio', 'High intensity interval training', 12, 'Mon, Wed, Fri 5:30 PM - 6:15 PM', 'Cardio Room', 'scheduled'),
  ('Pilates Core', 'Core strengthening and flexibility', 15, 'Tue, Thu, Sat 9:00 AM - 10:00 AM', 'Studio B', 'scheduled'),
  ('Boxing Fundamentals', 'Learn basic boxing techniques', 10, 'Wed, Fri 7:00 PM - 8:00 PM', 'Boxing Ring', 'scheduled');

-- Sample subscriptions (assuming members exist)
-- INSERT INTO subscriptions (member_id, plan_name, price, start_date, end_date, status) VALUES
--   ('member-id-1', 'Premium Monthly', 49.99, '2024-01-01', '2024-02-01', 'active'),
--   ('member-id-2', 'Basic Monthly', 29.99, '2024-02-01', '2024-03-01', 'active');

-- Sample payments (assuming members exist)
-- INSERT INTO payments (member_id, amount, method, status, reference, paid_at) VALUES
--   ('member-id-1', 49.99, 'credit_card', 'completed', 'PAY-001', '2024-01-01 10:00:00+00'),
--   ('member-id-2', 29.99, 'cash', 'completed', 'PAY-002', '2024-02-01 14:30:00+00');

-- Sample workout plans (assuming members and coaches exist)
-- INSERT INTO workout_plans (member_id, coach_id, title, notes) VALUES
--   ('member-id-1', 'coach-id-1', 'Weight Loss Program', 'Focus on cardio and strength training 3x per week'),
--   ('member-id-2', 'coach-id-2', 'Muscle Building', 'Progressive overload with compound movements');

-- Sample nutrition plans (assuming members and coaches exist)
-- INSERT INTO nutrition_plans (member_id, coach_id, title, notes) VALUES
--   ('member-id-1', 'coach-id-2', 'Keto Diet Plan', 'High fat, moderate protein, low carb approach'),
--   ('member-id-2', 'coach-id-1', 'Balanced Nutrition', 'Focus on whole foods and portion control');

-- Sample notifications (assuming users exist)
-- INSERT INTO notifications (user_id, title, message, type, read) VALUES
--   ('user-id-1', 'Welcome to Gx!', 'Thank you for joining our fitness community.', 'success', false),
--   ('user-id-2', 'Payment Reminder', 'Your membership payment is due in 3 days.', 'warning', false);
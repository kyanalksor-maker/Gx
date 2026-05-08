# إعداد Supabase للنظام

1. أنشئ مشروعًا جديدًا في [Supabase](https://app.supabase.com).
2. انتقل إلى إعدادات المشروع واحصل على:
   - `Project URL`
   - `anon key`
   - `service_role key`
3. انسخ القيم إلى ` .env.local `:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-public-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Gx Gym Management
```

4. افتح Supabase SQL Editor ونفّذ ملف الهجرة `supabase/migrations/001_init.sql`.
5. نفّذ ملف البذور `supabase/seed.sql` لإضافة الأدوار والحساب التجريبي.
6. فعّل Row Level Security (RLS) لكل جدول حسب السياسات الموجودة في ملف الهجرة.
7. انتقل إلى Authentication > Settings لتفعيل:
   - تسجيل الدخول بالبريد الإلكتروني وكلمة المرور
   - Social OAuth (Google)
   - Phone OTP

8. في Storage، أنشئ دلوًا باسم `avatars` لتخزين صور المستخدمين.

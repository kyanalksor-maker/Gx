# Gx Gym Management

نظام إدارة نادي رياضي كامل مبني على Next.js، Supabase، وTailwind CSS.

## الميزات

- تسجيل دخول/تسجيل عضوية حقيقية
- إدارة الأعضاء والمدربين والحجوزات والاشتراكات
- لوحة تحكم بإحصائيات وتقارير ديناميكية
- إنشاء، قراءة، تحديث، حذف CRUD لكامل النظام
- دعم Supabase Auth وSupabase Storage وRealtime
- نظام أدوار وصلاحيات متقدم
- نشر جاهز على Vercel

## هيكل المشروع

- `src/app` - صفحات التطبيق
- `src/components` - مكونات واجهة قابلة لإعادة الاستخدام
- `src/lib` - عميل Supabase وأدوات مشتركة
- `src/hooks` - خطافات React لإدارة الحالة والمصادقة
- `src/stores` - Zustand للحالة العالمية
- `src/types` - تعريفات TypeScript
- `supabase/migrations` - مخططات قاعدة البيانات

## بدء التشغيل محليًا

1. انسخ `.env.example` إلى `.env.local`
2. اضف مفاتيح Supabase الحقيقية
3. شغّل:

```bash
npm install
npm run dev
```

## روابط

- `/` - صفحة البداية
- `/auth/login` - تسجيل الدخول
- `/dashboard` - لوحة التحكم
- `/members` - إدارة الأعضاء
- `/coaches` - إدارة المدربين
- `/classes` - جلسات التدريب
- `/attendance` - الحضور
- `/subscriptions` - الاشتراكات
- `/payments` - المدفوعات
- `/workouts` - خطط التمرين
- `/nutrition` - خطط التغذية
- `/reports` - التقارير
- `/notifications` - مركز الإشعارات
- `/settings` - إعدادات النظام
- `/profile` - الملف الشخصي

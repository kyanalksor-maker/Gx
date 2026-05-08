# وثائق API

## المصادقة

### POST /api/auth/register
- Body: `email`, `password`, `full_name`, `role`
- Returns: `user`, `session`

### POST /api/auth/login
- Body: `email`, `password`
- Returns: `session`, `user`

### POST /api/auth/forgot-password
- Body: `email`
- Returns: رسالة إعادة تعيين

## الموارد

### `/api/members`
- GET: جلب قائمة الأعضاء
- POST: إنشاء عضو جديد

### `/api/coaches`
- GET: جلب المدربين
- POST: إضافة مدرب

### `/api/classes`
- GET: جلب الدورات
- POST: إنشاء دورة جديدة

### `/api/attendance`
- GET: سجل الحضور
- POST: تسجيل حضور

### `/api/subscriptions`
- GET: خطط الاشتراك
- POST: إنشاء اشتراك

### `/api/payments`
- GET: المدفوعات
- POST: تسجيل دفعة

### `/api/workouts`
- GET: خطط التمرين
- POST: إنشاء خطة تمرين

### `/api/nutrition`
- GET: خطط التغذية
- POST: إنشاء خطة تغذية

### `/api/notifications`
- GET: الإشعارات
- POST: إرسال إشعار

### `/api/settings`
- GET: إعدادات النظام
- PATCH: تحديث إعداد

### `/api/profiles`
- GET: الملف الشخصي
- PATCH: تحديث الملف

> كل نقاط النهاية تستخدم رأس `Authorization: Bearer <access_token>` للتحقق من المستخدم.

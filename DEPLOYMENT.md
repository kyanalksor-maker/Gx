# دليل النشر على Vercel

1. سجل الدخول إلى [Vercel](https://vercel.com).
2. أنشئ مشروعًا جديدًا واختر مستودع هذا المشروع.
3. تأكد من إعداد البيئة في Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

4. لا تقم بتحميل `SUPABASE_SERVICE_ROLE_KEY` إلى المتصفح.
5. اضبط الأمر الرئيسي على:

```bash
npm run build
```

6. اضغط Deploy.
7. بعد النشر، تأكد من أن التطبيق يعمل عبر URL الموفَّر.
8. يمكنك تفعيل الخطط التالية:
- قيود تسجيل الدخول
- إعدادات السلة التخزينية
- تنبيهات الخطأ باستخدام Vercel

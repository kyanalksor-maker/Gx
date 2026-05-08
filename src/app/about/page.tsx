export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            حول نظام إدارة الصالات الرياضية
          </h1>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              ثورة في إدارة الصالات الرياضية
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              تم تصميم نظام إدارة الصالات الرياضية هذا لتبسيط العمليات، تحسين تجربة الأعضاء، وتقديم رؤى قوية لأصحاب الصالات والمديرين.
            </p>

            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
              الميزات الرئيسية
            </h3>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-6 space-y-2">
              <li>تسجيل الأعضاء في الوقت الفعلي باستخدام رمز الاستجابة السريعة</li>
              <li>ملفات تعريف شاملة للأعضاء وتتبع التقدم</li>
              <li>إدارة الاشتراكات والدفع المرنة</li>
              <li>نظام جدولة وحجز الدورات</li>
              <li>إدارة المدربين والموظفين</li>
              <li>تقارير وتحليلات متقدمة</li>
              <li>تحكم في الأدوار المتعددة</li>
              <li>تصميم متجاوب مع الأجهزة المحمولة</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
              التقنيات المستخدمة
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              مبني باستخدام تقنيات الويب الحديثة مثل Next.js وTypeScript وSupabase وTailwind CSS للحصول على أداء وتجربة مستخدم مثالية.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
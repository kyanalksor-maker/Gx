import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowDown, ArrowRight, CheckCircle, Users, BarChart3, Clock, Lock, Zap, TrendingUp } from 'lucide-react'
import { PwaInstallPrompt } from '@/components/PwaInstallPrompt'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { RedirectIfAuthenticated } from '@/components/RedirectIfAuthenticated'

const downloadFile = '/GX-Gym-App.zip'
const downloadPath = path.join(process.cwd(), 'public', 'GX-Gym-App.zip')
const downloadAvailable = fs.existsSync(downloadPath)

export default function HomePage() {
  return (
    <>
      <RedirectIfAuthenticated />
      <SiteHeader showNotifications={false} />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.14),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,0.12),_transparent_28%),linear-gradient(180deg,#f8fafc_0%,#e2e8f0_100%)] dark:bg-slate-950 dark:bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.08),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(129,140,248,0.1),_transparent_33%)]">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-36 -right-36 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/5"></div>
            <div className="absolute -bottom-44 -left-32 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl dark:bg-purple-600/5"></div>
          </div>

        <div className="relative mx-auto w-full max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Left Column */}
            <div className="space-y-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 px-4 py-2 shadow-sm dark:from-blue-900/20 dark:to-cyan-900/20">
                <Zap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  جديد: لوحة تحكم ذكية مع تحليلات فورية
                </span>
              </div>

              {/* Main Heading */}
              <div className="space-y-5 max-w-2xl">
                <h1 className="text-5xl font-black text-slate-950 dark:text-white sm:text-6xl xl:text-7xl leading-tight">
                  نظام إدارة النادي الرياضي الذكي
                </h1>
                <p className="text-xl leading-8 text-slate-600 dark:text-slate-300">
                  حل متكامل لإدارة الأعضاء، المدربين، الاشتراكات، المدفوعات، والحضور باحترافية. تجربة واجهة حديثة جاهزة لكل نادي رياضي.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/auth/register" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-2xl shadow-blue-500/20 hover:from-blue-700 hover:to-violet-700 transition-all h-16 text-base gap-2 group">
                    ابدأ الآن مجاناً
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/auth/login" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full border border-slate-300 bg-white/90 text-slate-900 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-blue-600 dark:hover:bg-blue-950/20 font-semibold h-16 text-base">
                    تسجيل الدخول
                  </Button>
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/95">
                  <p className="text-sm text-slate-500 dark:text-slate-400">نوادي موثوقة</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">120+</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/95">
                  <p className="text-sm text-slate-500 dark:text-slate-400">زيادة الكفاءة</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">+35%</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/95">
                  <p className="text-sm text-slate-500 dark:text-slate-400">دعم متواصل</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">24/7</p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-[minmax(200px,_1fr)_auto] items-center">
                {downloadAvailable ? (
                  <>
                    <a href={downloadFile} download className="w-full sm:w-auto">
                      <Button size="lg" variant="outline" className="w-full border-2 border-slate-200 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:hover:border-blue-600 dark:hover:bg-blue-950/20 font-semibold h-14 text-base gap-3">
                        <img src="/icon.svg" alt="GX Gym app icon" className="h-6 w-6 rounded-full bg-white/90 dark:bg-slate-900" />
                        <span>تنزيل التطبيق الآن</span>
                        <ArrowDown className="h-5 w-5" />
                      </Button>
                    </a>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      سيبدأ التنزيل مباشرة عند الضغط على الزر.
                    </p>
                  </>
                ) : (
                  <div className="w-full rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                    ملف تنزيل التطبيق غير متوفر حالياً. الرجاء إضافة الملف <span className="font-semibold">public/GX-Gym-App.zip</span> أو تحديث رابط التنزيل.
                  </div>
                )}
              </div>
              <PwaInstallPrompt />

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle className="h-5 w-5 text-green-500" /> بدون بطاقة ائتمان
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle className="h-5 w-5 text-green-500" /> دعم عربي 24/7
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle className="h-5 w-5 text-green-500" /> تشفير آمن
                </div>
              </div>
            </div>

            {/* Right Column - Dashboard Preview */}
            <div className="relative">
              <div className="rounded-3xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 p-1 shadow-2xl">
                <div className="rounded-3xl bg-white dark:bg-slate-900 p-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                    لوحة التحكم الرئيسية
                  </h2>
                  <ul className="space-y-4">
                    {[
                      'إدارة شاملة للأعضاء والمدربين',
                      'نظام حضور وقتي مع QR Code',
                      'تقارير وتحليلات متقدمة',
                      'إدارة الاشتراكات والمدفوعات',
                      'جدولة الدورات والحجوزات',
                      'إشعارات وتنبيهات تلقائية'
                    ].map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle className="h-6 w-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              المميزات الرئيسية
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              كل ما تحتاجه لإدارة نادياً الرياضي بكفاءة واحترافية
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'إدارة الأعضاء',
                description: 'إدارة كاملة للبيانات الشخصية، الاشتراكات، والحضور'
              },
              {
                icon: BarChart3,
                title: 'التحليلات والتقارير',
                description: 'رؤى عميقة حول الإيرادات والأعضاء والأداء'
              },
              {
                icon: Clock,
                title: 'نظام الحضور',
                description: 'تسجيل حضور فوري مع QR Code والتحليلات الزمنية'
              },
              {
                icon: Lock,
                title: 'أمان عالي',
                description: 'تشفير شامل وحماية البيانات مع Supabase'
              },
              {
                icon: TrendingUp,
                title: 'إدارة المدفوعات',
                description: 'تتبع الاشتراكات والفواتير والدفعات بسهولة'
              },
              {
                icon: Zap,
                title: 'سرعة ورود فعل',
                description: 'أداء عالي وتحديثات فورية للبيانات'
              }
            ].map((feature, idx) => {
              const IconComponent = feature.icon
              return (
                <div key={idx} className="group rounded-2xl border border-slate-200 dark:border-slate-800 p-8 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg transition-all dark:hover:bg-slate-900/50">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 dark:from-blue-600/20 dark:to-blue-700/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-blue-600/30 transition-all mb-4">
                    <IconComponent className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-12">
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400 font-semibold">الأسعار</p>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white">اختر خطة تناسب ناديك</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              خطط مرنة لجميع أحجام النوادي مع دعم كامل لمديري النوادي والمدربين.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'أساسي',
                price: '50$',
                description: 'الوصول إلى إدارة الأعضاء، الحضور، والإعدادات الأساسية',
              },
              {
                title: 'مهني',
                price: '120$',
                description: 'إضافة التقارير، الاشتراكات، والمدفوعات مع إشعارات متقدمة',
              },
              {
                title: 'شامل',
                price: '200$',
                description: 'كل الميزات مع دعم كامل وإعدادات مخصصة للنوادي الكبيرة',
              },
            ].map((plan) => (
              <div key={plan.title} className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">{plan.title}</h3>
                <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-4">{plan.price}</p>
                <p className="text-slate-600 dark:text-slate-400">{plan.description}</p>
                <button className="mt-8 inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700">
                  اختر هذه الخطة
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-900 dark:to-blue-950">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            جاهز للبدء؟
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            انضم إلى مئات النوادي الرياضية التي تثق بنا لإدارة عملياتهم
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold h-14 text-base shadow-xl">
                إنشاء حساب مجاني
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20 font-semibold h-14 text-base">
                تعرف على المزيد
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">GX GYM</h3>
              <p className="text-sm">نظام إدارة نوادي رياضية متكامل وحديث</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">المنتج</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#features" className="hover:text-white transition">المميزات</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition">الأسعار</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">الشركة</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-white transition">عن الشركة</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">تواصل معنا</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">القانونية</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/privacy" className="hover:text-white transition">الخصوصية</Link></li>
                <li><Link href="/terms" className="hover:text-white transition">الشروط</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; 2026 GX Gym Management. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </main>
    </>
  )
}


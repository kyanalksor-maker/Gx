export default function FAQPage() {
  const faqs = [
    {
      question: 'كيف أسجل للحصول على اشتراك؟',
      answer: 'يمكنك التسجيل عبر الإنترنت من خلال موقعنا أو زيارة الصالة الرياضية شخصياً. نقدم خطط اشتراك متنوعة لتناسب احتياجاتك.'
    },
    {
      question: 'ما هي أوقات العمل؟',
      answer: 'نحن مفتوحون من الإثنين إلى الجمعة من الساعة 5:00 صباحاً حتى 11:00 مساءً، وفي عطلات نهاية الأسبوع من 6:00 صباحاً حتى 10:00 مساءً.'
    },
    {
      question: 'هل تقدمون تدريباً شخصياً؟',
      answer: 'نعم، لدينا مدربون شخصيون معتمدون متاحون. يمكنك حجز الجلسات عبر التطبيق أو عند مكتب الاستقبال.'
    },
    {
      question: 'هل يمكنني تجميد اشتراكي؟',
      answer: 'نعم، يمكن للأعضاء تجميد اشتراكهم لمدة تصل إلى 3 أشهر سنوياً. تواصل مع الاستقبال للمساعدة.'
    },
    {
      question: 'ماذا يجب أن أحضر في زيارتي الأولى؟',
      answer: 'أحضر بطاقة هوية صادرة عن جهة حكومية، ملابس رياضية مريحة، وزجاجة ماء. سنوفر المناشف وخدمة الخزائن.'
    },
    {
      question: 'هل لديكم دروس لياقة جماعية؟',
      answer: 'نعم، نقدم مجموعة متنوعة من الدروس الجماعية مثل اليوغا، التمرين المكثف، الدراجة، والتدريب القوي. تحقق من جدولنا لمعرفة التوافر.'
    },
    {
      question: 'كيف أستخدم تسجيل الدخول عبر رمز الاستجابة السريعة؟',
      answer: 'افتح تطبيق الصالة الرياضية، امسح رمز الاستجابة السريعة عند المدخل، وسيتم تسجيل دخولك تلقائياً.'
    },
    {
      question: 'ما هي طرق الدفع المقبولة؟',
      answer: 'نقبل النقد، بطاقات الائتمان، والمدفوعات عبر الإنترنت من خلال بوابتنا الآمنة.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            الأسئلة الشائعة
          </h1>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              لم تجد ما تبحث عنه؟
            </p>
            <a
              href="/contact"
              className="inline-block bg-indigo-600 text-white py-2 px-6 rounded-md hover:bg-indigo-700 transition-colors"
            >
              تواصل معنا
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
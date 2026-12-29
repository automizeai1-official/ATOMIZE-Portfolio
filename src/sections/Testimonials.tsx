import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'

const testimonials = [
  {
    nameAr: 'أحمد محمد', nameEn: 'Ahmed Mohamed',
    roleAr: 'مؤسس شركة ناشئة', roleEn: 'Startup Founder',
    projectAr: 'منصة ويب متكاملة', projectEn: 'Full Web Platform',
    textAr: 'نجح فريق ATOMIZE في تحويل رؤيتنا إلى منصة رقمية متكاملة تفوق التوقعات. تميزوا بالدقة الهندسية العالية والالتزام الصارم بجدول التسليم.',
    textEn: 'ATOMIZE turned our vision into a world-class digital platform that exceeded expectations. Exceptional engineering and strict adherence to timelines.',
    initialsAr: 'أ', initialsEn: 'A',
  },
  {
    nameAr: 'سارة عبدالله', nameEn: 'Sara Abdullah',
    roleAr: 'مديرة تجارة إلكترونية', roleEn: 'E-Commerce Manager',
    projectAr: 'متجر Shopify مخصص', projectEn: 'Custom Shopify Store',
    textAr: 'تطوير متجرنا مع ATOMIZE أحدث نقلة نوعية في تجربة الشراء ومعدلات التحويل. فريق استشاري خبير يفهم أدق تفاصيل التجارة الإلكترونية.',
    textEn: 'Building our store with ATOMIZE created a measurable leap in user experience and conversion rates. A true technical partner we rely on.',
    initialsAr: 'س', initialsEn: 'S',
  },
  {
    nameAr: 'خالد إبراهيم', nameEn: 'Khaled Ibrahim',
    roleAr: 'مدير العمليات والتشغيل', roleEn: 'Operations Director',
    projectAr: 'أتمتة وذكاء اصطناعي', projectEn: 'AI & Workflow Automation',
    textAr: 'حلول أتمتة العمليات والذكاء الاصطناعي التي طوروها لنا وفرت مئات الساعات التشغيلية شهرياً، مع دعم فني مستمر واستجابة فورية بأعلى احترافية.',
    textEn: 'The workflow automation and AI systems they built save us hundreds of operational hours monthly, backed by responsive post-launch engineering support.',
    initialsAr: 'خ', initialsEn: 'K',
  },
]

export default function Testimonials() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()

  return (
    <section
      id="testimonials"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="section-container">
        <div className="mb-12 max-w-[640px]">
          <h2 className="type-h2">{t('testimonials.title')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((tm) => (
            <blockquote
              key={tm.nameEn}
              className="flex flex-col p-6 rounded-xl border"
              style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
            >
              <p className="type-body mb-6 flex-1" style={{ color: 'var(--text-sub)' }}>
                {isRTL ? `«${tm.textAr}»` : `"${tm.textEn}"`}
              </p>

              <footer className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold shrink-0"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  aria-hidden="true"
                >
                  {isRTL ? tm.initialsAr : tm.initialsEn}
                </div>
                <div>
                  <cite className="block not-italic type-small font-bold" style={{ color: 'var(--text)' }}>
                    {isRTL ? tm.nameAr : tm.nameEn}
                  </cite>
                  <div className="type-small" style={{ color: 'var(--text-muted)' }}>
                    {isRTL ? `${tm.roleAr} · ${tm.projectAr}` : `${tm.roleEn} · ${tm.projectEn}`}
                  </div>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

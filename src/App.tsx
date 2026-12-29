import { MotionConfig } from 'framer-motion'
import { useThemeContext } from './context/ThemeContext'
import Header from './components/Header'
import WhatsAppWidget from './components/WhatsAppWidget'
import BackToTop from './components/BackToTop'
import LeadCaptureModal from './components/LeadCaptureModal'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Portfolio from './sections/Portfolio'
import HowItWorks from './sections/HowItWorks'
import WhyUs from './sections/WhyUs'
import Testimonials from './sections/Testimonials'
import Pricing from './sections/Pricing'
import TechStack from './sections/TechStack'
import CTA from './sections/CTA'
import Contact from './sections/Contact'
import FAQ from './sections/FAQ'
import Footer from './sections/Footer'

function NotFoundPage({ isRTL }: { isRTL: boolean }) {
  return (
    <main className="min-h-[70vh] flex items-center justify-center py-16">
      <div className="section-container text-center max-w-[520px]">
        <p className="type-small font-bold mb-2 bidi-ltr" style={{ color: 'var(--accent)' }}>
          404
        </p>
        <h1 className="type-h1 mb-4">
          {isRTL ? 'الصفحة غير موجودة' : 'Page not found'}
        </h1>
        <p className="type-body mb-8" style={{ color: 'var(--text-sub)' }}>
          {isRTL
            ? 'الرابط الذي فتحته غير متاح أو تم نقله.'
            : 'The link you followed is unavailable or has moved.'}
        </p>
        <a href="/" className="btn-primary inline-flex items-center px-6 rounded-lg type-small font-bold">
          {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
        </a>
      </div>
    </main>
  )
}

export default function App() {
  const { isRTL } = useThemeContext()
  const path = typeof window !== 'undefined' ? window.location.pathname : '/'
  const isHome = path === '/' || path === '/index.html'

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
        >
          {isRTL ? 'انتقل إلى المحتوى' : 'Skip to content'}
        </a>

        <Header />

        {isHome ? (
          <main id="main-content">
            <Hero />
            <Services />
            <Portfolio />
            <HowItWorks />
            <WhyUs />
            <Testimonials />
            <Pricing />
            <TechStack />
            <CTA />
            <Contact />
            <FAQ />
          </main>
        ) : (
          <NotFoundPage isRTL={isRTL} />
        )}

        <Footer />
        <WhatsAppWidget />
        <BackToTop />
        <LeadCaptureModal />
      </div>
    </MotionConfig>
  )
}

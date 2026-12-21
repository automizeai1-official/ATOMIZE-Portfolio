import { useThemeContext } from './context/ThemeContext'
import { useTranslation } from 'react-i18next'
import Header from './components/Header'
import WhatsAppWidget from './components/WhatsAppWidget'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Portfolio from './sections/Portfolio'
import TechStack from './sections/TechStack'
import HowItWorks from './sections/HowItWorks'
import Pricing from './sections/Pricing'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const { isRTL } = useThemeContext()
  const { t } = useTranslation()

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
        style={{ backgroundColor: 'var(--accent)', color: '#040B11' }}
      >
        {t('nav.skipToContent')}
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Services />
        <Portfolio />
        <TechStack />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  )
}

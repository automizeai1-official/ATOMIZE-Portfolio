import { Component, type ReactNode } from 'react'
import { useThemeContext } from './context/ThemeContext'
import { useTranslation } from 'react-i18next'
import LenisProvider from './motion/LenisProvider'
import IntroOverlay from './components/IntroOverlay'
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

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#040B11] text-[#F8FAFC]">
          <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
          <p className="text-[#B8C7D9] mb-4">Please reload the page or contact us on WhatsApp (+201112550714).</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-full bg-[#88E03F] text-[#040B11] font-semibold"
          >
            Reload
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  const { isRTL } = useThemeContext()
  const { t } = useTranslation()

  return (
    <ErrorBoundary>
      <LenisProvider>
        <div
          className="min-h-screen overflow-x-hidden"
          style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          <IntroOverlay />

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
      </LenisProvider>
    </ErrorBoundary>
  )
}

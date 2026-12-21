import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Mail, Phone, Loader2, Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { trackEvent } from '../lib/analytics'
import { DURATIONS, EASINGS } from '../motion/tokens'

type Tab = 'consultation' | 'estimation'

const CONTACT_WEBHOOK =
  import.meta.env.VITE_CONTACT_WEBHOOK_URL ||
  import.meta.env.VITE_OTP_WEBHOOK_URL ||
  ''

export default function Contact() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const [activeTab, setActiveTab] = useState<Tab>('consultation')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [service, setService] = useState('')
  const [budget, setBudget] = useState('')
  const [timeline, setTimeline] = useState('')

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [validationError, setValidationError] = useState('')

  const serviceOptions = t('contact.form.services', { returnObjects: true }) as string[]
  const budgetOptions = t('contact.form.budgets', { returnObjects: true }) as string[]
  const timelineOptions = t('contact.form.timelines', { returnObjects: true }) as string[]

  const waText = encodeURIComponent(
    isRTL
      ? 'مرحباً فريق ATOMIZE، أرغب في مناقشة مشروع جديد.'
      : 'Hi ATOMIZE team, I would like to discuss a new project.'
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setValidationError('')

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)

    if (!trimmedName || !emailValid || !trimmedMessage) {
      setValidationError(t('contact.form.validationRequired'))
      return
    }

    setStatus('sending')

    const payload = {
      type: activeTab,
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim() || null,
      service: activeTab === 'estimation' ? service || null : null,
      budget: activeTab === 'estimation' ? budget || null : null,
      timeline: activeTab === 'estimation' ? timeline || null : null,
      message: trimmedMessage,
      source: 'atomize-portfolio',
    }

    if (CONTACT_WEBHOOK) {
      try {
        const res = await fetch(CONTACT_WEBHOOK, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        trackEvent('contact_submit_success', { tab: activeTab })
        setStatus('success')
        setName('')
        setEmail('')
        setPhone('')
        setMessage('')
        return
      } catch {
        setStatus('error')
        return
      }
    }

    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Phone: ${phone.trim() || '-'}`,
      activeTab === 'estimation' && service ? `Service: ${service}` : '',
      activeTab === 'estimation' && budget ? `Budget: ${budget}` : '',
      activeTab === 'estimation' && timeline ? `Timeline: ${timeline}` : '',
      `Message:\n${trimmedMessage}`,
    ]
      .filter(Boolean)
      .join('\n')

    trackEvent('contact_mailto_fallback', { tab: activeTab })
    window.location.href = `mailto:automizeai1@gmail.com?subject=${encodeURIComponent(
      `ATOMIZE - ${activeTab === 'consultation' ? 'Inquiry' : 'Project Quote'}`
    )}&body=${encodeURIComponent(body)}`
    setStatus('idle')
  }

  const inputClass =
    'w-full px-4 py-3 rounded-lg border text-[16px] transition-colors bg-[var(--surface2)] border-[var(--border)] text-[var(--text)] focus:border-[var(--accent)]'

  return (
    <section id="contact" className="py-16 md:py-28" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[640px] mb-12">
          <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-bold mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-[16px] sm:text-[17px]" style={{ color: 'var(--text-sub)' }}>
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 card-surface p-6 sm:p-8">
            <div
              className="flex rounded-lg border p-1 mb-7"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
              role="tablist"
            >
              {(['consultation', 'estimation'] as Tab[]).map((tab) => {
                const active = activeTab === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveTab(tab)
                      setStatus('idle')
                      setValidationError('')
                    }}
                    className="flex-1 min-h-[44px] rounded-md text-[15px] font-semibold transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--primary-teal)' : 'transparent',
                      color: active ? '#FFFFFF' : 'var(--text-sub)',
                    }}
                  >
                    {t(`contact.tabs.${tab}`)}
                  </button>
                )
              })}
            </div>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: DURATIONS.base, ease: EASINGS.easeOut }}
                className="py-10 text-center"
                aria-live="polite"
              >
                <div
                  className="w-12 h-12 rounded-full border-2 mx-auto mb-4 flex items-center justify-center"
                  style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                >
                  <Check size={22} aria-hidden="true" />
                </div>
                <p className="text-[17px] font-semibold mb-5" style={{ color: 'var(--text)' }}>
                  {t('contact.form.success')}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="btn-secondary-blue px-6 rounded-full text-[15px]"
                >
                  {t('contact.tabs.consultation')}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-[14px] font-medium mb-2" style={{ color: 'var(--text-sub)' }}>
                      {t('contact.form.name')}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('contact.form.placeholders.name')}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-[14px] font-medium mb-2" style={{ color: 'var(--text-sub)' }}>
                      {t('contact.form.email')}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('contact.form.placeholders.email')}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-[14px] font-medium mb-2" style={{ color: 'var(--text-sub)' }}>
                    {t('contact.form.phone')}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('contact.form.placeholders.phone')}
                    className={inputClass}
                  />
                </div>

                {activeTab === 'estimation' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="contact-service" className="block text-[14px] font-medium mb-2" style={{ color: 'var(--text-sub)' }}>
                        {t('contact.form.service')}
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={inputClass}
                      >
                        <option value="">{t('contact.form.placeholders.service')}</option>
                        {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-budget" className="block text-[14px] font-medium mb-2" style={{ color: 'var(--text-sub)' }}>
                        {t('contact.form.budget')}
                      </label>
                      <select
                        id="contact-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className={inputClass}
                      >
                        <option value="">{t('contact.form.placeholders.budget')}</option>
                        {budgetOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-timeline" className="block text-[14px] font-medium mb-2" style={{ color: 'var(--text-sub)' }}>
                        {t('contact.form.timeline')}
                      </label>
                      <select
                        id="contact-timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className={inputClass}
                      >
                        <option value="">{t('contact.form.placeholders.timeline')}</option>
                        {timelineOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="contact-message" className="block text-[14px] font-medium mb-2" style={{ color: 'var(--text-sub)' }}>
                    {activeTab === 'estimation' ? t('contact.form.brief') : t('contact.form.message')}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={activeTab === 'estimation' ? t('contact.form.placeholders.brief') : t('contact.form.placeholders.message')}
                    className={inputClass}
                  />
                </div>

                {validationError && (
                  <p className="text-[14px] font-medium text-red-400" role="alert">
                    {validationError}
                  </p>
                )}

                {status === 'error' && (
                  <div className="p-4 rounded-lg border border-red-400/50 bg-red-950/30 text-[14px]" role="alert">
                    <p className="mb-2 text-red-200">{t('contact.form.error')}</p>
                    <button type="submit" className="underline font-semibold text-white">
                      {t('contact.form.retry')}
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 rounded-full btn-primary-lime text-[16px] disabled:opacity-60 active:scale-[0.98]"
                >
                  {status === 'sending' && <Loader2 size={17} className="animate-spin" aria-hidden="true" />}
                  <span>{status === 'sending' ? t('contact.form.submitting') : t('contact.form.submit')}</span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <a
              href={`https://wa.me/201112550714?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'contact' })}
              className="card-surface p-5 flex items-center gap-4 hover:border-[var(--accent)]"
            >
              <MessageCircle size={22} style={{ color: '#25D366' }} aria-hidden="true" />
              <div>
                <div className="text-[16px] font-semibold">{t('contact.info.whatsapp')}</div>
                <div className="text-[14px] font-mono" style={{ color: 'var(--text-sub)' }}>+201112550714</div>
              </div>
            </a>

            <a
              href="mailto:automizeai1@gmail.com"
              className="card-surface p-5 flex items-center gap-4"
            >
              <Mail size={22} style={{ color: 'var(--accent2)' }} aria-hidden="true" />
              <div>
                <div className="text-[16px] font-semibold">{t('contact.info.email')}</div>
                <div className="text-[14px] font-mono" style={{ color: 'var(--text-sub)' }}>automizeai1@gmail.com</div>
              </div>
            </a>

            <a
              href="tel:+201112550714"
              className="card-surface p-5 flex items-center gap-4"
            >
              <Phone size={22} style={{ color: 'var(--primary-teal)' }} aria-hidden="true" />
              <div>
                <div className="text-[16px] font-semibold">{t('contact.info.call')}</div>
                <div className="text-[14px] font-mono" style={{ color: 'var(--text-sub)' }}>+201112550714</div>
              </div>
            </a>

            <p className="text-[14px] pt-2" style={{ color: 'var(--text-muted)' }}>
              {t('contact.info.responseTime')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

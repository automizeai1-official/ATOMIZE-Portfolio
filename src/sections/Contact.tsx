import { useState } from 'react'
import { MessageCircle, Mail, Phone, Send, Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { socialLinks } from '../data/socials'

type Tab = 'consultation' | 'estimation'

function InputField({
  id,
  label,
  placeholder,
  name,
  type = 'text',
  required = false,
  dir,
}: {
  id: string
  label: string
  placeholder: string
  name: string
  type?: string
  required?: boolean
  dir?: 'ltr' | 'rtl'
}) {
  return (
    <div>
      <label htmlFor={id} className="block type-small font-semibold mb-2" style={{ color: 'var(--text)' }}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        required={required}
        dir={dir}
        placeholder={placeholder}
        className="w-full px-4 min-h-[48px] rounded-lg border type-small transition-colors"
        style={{
          backgroundColor: 'var(--surface2)',
          borderColor: 'var(--border)',
          color: 'var(--text)',
        }}
      />
    </div>
  )
}

function SelectField({
  id,
  label,
  name,
  options,
}: {
  id: string
  label: string
  name: string
  options: string[]
}) {
  return (
    <div>
      <label htmlFor={id} className="block type-small font-semibold mb-2" style={{ color: 'var(--text)' }}>
        {label}
      </label>
      <select
        id={id}
        name={name}
        className="w-full px-4 min-h-[48px] rounded-lg border type-small transition-colors"
        style={{
          backgroundColor: 'var(--surface2)',
          borderColor: 'var(--border)',
          color: 'var(--text)',
        }}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  )
}

export default function Contact() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const [activeTab, setActiveTab] = useState<Tab>('consultation')
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const serviceOptions = t('contact.form.services', { returnObjects: true }) as string[]
  const budgetOptions = t('contact.form.budgets', { returnObjects: true }) as string[]
  const timelineOptions = t('contact.form.timelines', { returnObjects: true }) as string[]

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSending(true)
    const data = new FormData(e.currentTarget)
    const lines = [
      `Name: ${String(data.get('name') || '').trim()}`,
      `Email: ${String(data.get('email') || '').trim()}`,
      `Phone: ${String(data.get('phone') || '-').trim()}`,
    ]
    if (activeTab === 'estimation') {
      lines.push(`Service: ${String(data.get('service') || '-')}`)
      lines.push(`Budget: ${String(data.get('budget') || '-')}`)
      lines.push(`Timeline: ${String(data.get('timeline') || '-')}`)
    }
    lines.push(`Message: ${String(data.get('message') || data.get('brief') || '').trim()}`)
    const subject = `ATOMIZE - ${activeTab === 'consultation' ? 'Free Consultation' : 'Project Estimation'}`
    window.location.href = `mailto:automizeai1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
    setTimeout(() => {
      setSending(false)
      setSent(true)
    }, 500)
  }

  return (
    <section
      id="contact"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      <div className="section-container">
        <div className="mb-12 max-w-[640px]">
          <h2 className="type-h2 mb-4">{t('contact.title')}</h2>
          <p className="type-body" style={{ color: 'var(--text-sub)' }}>
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div
            className="lg:col-span-3 rounded-xl border p-6 md:p-8"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div
              className="flex rounded-lg border mb-6 p-1"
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
                      setSent(false)
                    }}
                    className="flex-1 min-h-[44px] px-3 rounded-md type-small font-semibold transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active ? 'var(--accent-fg)' : 'var(--text-sub)',
                    }}
                  >
                    {t(`contact.tabs.${tab}`)}
                  </button>
                )
              })}
            </div>

            {sent ? (
              <div className="text-center py-12" role="status">
                <p className="type-body font-semibold mb-4" style={{ color: 'var(--text)' }}>
                  {t('contact.form.success')}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="btn-secondary px-6 rounded-lg type-small font-semibold"
                >
                  {isRTL ? 'إرسال رسالة أخرى' : 'Send another message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    id="contact-name"
                    label={t('contact.form.name')}
                    placeholder={t('contact.form.placeholders.name')}
                    name="name"
                    required
                  />
                  <InputField
                    id="contact-email"
                    label={t('contact.form.email')}
                    placeholder={t('contact.form.placeholders.email')}
                    name="email"
                    type="email"
                    dir="ltr"
                    required
                  />
                </div>

                <InputField
                  id="contact-phone"
                  label={t('contact.form.phone')}
                  placeholder={t('contact.form.placeholders.phone')}
                  name="phone"
                  type="tel"
                  dir="ltr"
                />

                {activeTab === 'estimation' ? (
                  <>
                    <SelectField
                      id="contact-service"
                      label={t('contact.form.service')}
                      name="service"
                      options={[t('contact.form.placeholders.service'), ...serviceOptions]}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <SelectField
                        id="contact-budget"
                        label={t('contact.form.budget')}
                        name="budget"
                        options={[t('contact.form.placeholders.budget'), ...budgetOptions]}
                      />
                      <SelectField
                        id="contact-timeline"
                        label={t('contact.form.timeline')}
                        name="timeline"
                        options={[t('contact.form.placeholders.timeline'), ...timelineOptions]}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-brief" className="block type-small font-semibold mb-2" style={{ color: 'var(--text)' }}>
                        {t('contact.form.brief')}
                      </label>
                      <textarea
                        id="contact-brief"
                        name="brief"
                        required
                        placeholder={t('contact.form.placeholders.brief')}
                        rows={4}
                        className="w-full p-4 rounded-lg border type-small resize-y"
                        style={{
                          backgroundColor: 'var(--surface2)',
                          borderColor: 'var(--border)',
                          color: 'var(--text)',
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <div>
                    <label htmlFor="contact-message" className="block type-small font-semibold mb-2" style={{ color: 'var(--text)' }}>
                      {t('contact.form.message')}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      placeholder={t('contact.form.placeholders.message')}
                      rows={5}
                      className="w-full p-4 rounded-lg border type-small resize-y"
                      style={{
                        backgroundColor: 'var(--surface2)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)',
                      }}
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="btn-primary w-full flex items-center justify-center gap-2 min-h-[48px] rounded-lg type-small font-bold disabled:opacity-60"
                >
                  <span>{sending ? t('contact.form.submitting') : t('contact.form.submit')}</span>
                  {!sending && <Send size={16} aria-hidden="true" />}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <a
              href="https://wa.me/201112550714"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl border transition-colors hover:border-[var(--accent)]"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <MessageCircle size={22} aria-hidden="true" />
              </div>
              <div>
                <div className="type-small font-bold" style={{ color: 'var(--text)' }}>
                  {t('contact.info.whatsapp')}
                </div>
                <div className="type-small bidi-ltr" style={{ color: 'var(--text-sub)' }}>
                  +20 111 255 0714
                </div>
              </div>
            </a>

            <a
              href="mailto:automizeai1@gmail.com"
              className="flex items-center gap-4 p-4 rounded-xl border transition-colors hover:border-[var(--accent)]"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <Mail size={22} aria-hidden="true" />
              </div>
              <div>
                <div className="type-small font-bold" style={{ color: 'var(--text)' }}>
                  {t('contact.info.email')}
                </div>
                <div className="type-small bidi-ltr" style={{ color: 'var(--text-sub)' }}>
                  automizeai1@gmail.com
                </div>
              </div>
            </a>

            <a
              href="tel:+201112550714"
              className="flex items-center gap-4 p-4 rounded-xl border transition-colors hover:border-[var(--accent)]"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <Phone size={22} aria-hidden="true" />
              </div>
              <div>
                <div className="type-small font-bold" style={{ color: 'var(--text)' }}>
                  {t('contact.info.call')}
                </div>
                <div className="type-small bidi-ltr" style={{ color: 'var(--text-sub)' }}>
                  +20 111 255 0714
                </div>
              </div>
            </a>

            <div
              className="flex items-center gap-3 p-4 rounded-xl border"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <Clock size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
              <span className="type-small" style={{ color: 'var(--text-sub)' }}>
                {t('contact.info.responseTime')}
              </span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-sub)', backgroundColor: 'var(--surface)' }}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

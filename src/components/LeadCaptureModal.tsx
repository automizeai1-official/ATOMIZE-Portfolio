import { useState, useEffect, useRef } from 'react'
import { X, ShieldCheck, Mail, Phone, User, ArrowRight, RefreshCw, CheckCircle2, Lock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'

// Webhook URL is read strictly from environment configuration (no hardcoded secret fallback).
// Note: Any VITE_* variable is embedded into the public client bundle at build time.
// For production anti-abuse protection (rate limiting / bot checks), route requests through a serverless proxy.
const OTP_WEBHOOK_URL = (import.meta.env.VITE_OTP_WEBHOOK_URL as string | undefined)?.trim() || ''

interface LeadData {
  name: string
  email: string
  phone: string
}

interface OtpResponse {
  valid?: boolean
  verified?: boolean
  success?: boolean
  message?: string
}

const toEnglishDigits = (str: string) =>
  str.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString())

const normalizePhone = (rawPhone: string) => {
  const digits = toEnglishDigits(rawPhone).trim().replace(/[^\d+]/g, '')
  if (digits.startsWith('01') && digits.length === 11) {
    return '+2' + digits
  }
  return digits
}

export default function LeadCaptureModal() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()

  const [isVerified, setIsVerified] = useState(() => {
    try {
      return !!localStorage.getItem('atomize_lead_verified')
    } catch {
      return false
    }
  })
  // Never auto-open over the hero on initial load (preserves LCP & readability)
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<'form' | 'otp' | 'success'>('form')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const [formData, setFormData] = useState<LeadData>({ name: '', email: '', phone: '' })
  const [otp, setOtp] = useState(['', '', '', ''])
  const [timer, setTimer] = useState(60)
  const [canResend, setCanResend] = useState(false)
  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([])

  const handleClose = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1)
      }, 1000)
    } else if (timer === 0) {
      setCanResend(true)
    }
    return () => clearInterval(interval)
  }, [step, timer])

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    const name = formData.name.trim()
    const email = formData.email.trim()
    const formattedPhone = normalizePhone(formData.phone)

    if (!name || !email || !formattedPhone) {
      setErrorMessage(isRTL ? 'يرجى إكمال جميع الحقول المطلوبة' : 'Please fill in all fields')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setErrorMessage(isRTL ? 'يرجى إدخال بريد إلكتروني صالح' : 'Please enter a valid email address')
      return
    }

    const phoneDigits = formattedPhone.replace(/\D/g, '')
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      setErrorMessage(isRTL ? 'يرجى إدخال رقم واتساب صالح' : 'Please enter a valid WhatsApp phone number')
      return
    }

    if (!OTP_WEBHOOK_URL) {
      setErrorMessage(
        isRTL
          ? 'خدمة التحقق غير مفعّلة حالياً، يمكنك التواصل معنا مباشرة عبر واتساب أو نموذج التواصل.'
          : 'Verification service is currently unavailable. Please contact us directly via WhatsApp or the contact form.'
      )
      return
    }

    setLoading(true)

    try {
      const response = await fetch(OTP_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'send_otp',
          name,
          email,
          phone: formattedPhone,
          timestamp: new Date().toISOString(),
          language: isRTL ? 'ar' : 'en',
        }),
      })

      if (!response.ok) {
        const resData = (await response.json().catch(() => null)) as OtpResponse | null
        setErrorMessage(
          resData?.message ||
            (isRTL ? 'تعذر إرسال الرمز، يرجى المحاولة لاحقاً' : 'Failed to send code, please try again')
        )
        return
      }

      setFormData((prev) => ({ ...prev, name, email, phone: formattedPhone }))
      setStep('otp')
      setTimer(60)
      setCanResend(false)
      setTimeout(() => otpInputsRef.current[0]?.focus(), 100)
    } catch {
      setErrorMessage(isRTL ? 'تعذر إرسال الرمز، يرجى المحاولة لاحقاً' : 'Failed to send code, please try again')
    } finally {
      setLoading(false)
    }
  }

  const handleOtpChange = (index: number, rawValue: string) => {
    const value = toEnglishDigits(rawValue)
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    if (value && index < 3) {
      otpInputsRef.current[index + 1]?.focus()
    }
  }

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pasted = toEnglishDigits(e.clipboardData.getData('text')).replace(/\D/g, '').slice(0, 4)
    if (pasted.length > 0) {
      const newOtp = [...otp]
      for (let i = 0; i < 4; i++) {
        newOtp[i] = pasted[i] || ''
      }
      setOtp(newOtp)
      otpInputsRef.current[Math.min(pasted.length, 3)]?.focus()
    }
  }

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus()
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    const enteredCode = otp.join('')

    if (enteredCode.length < 4) {
      setErrorMessage(isRTL ? 'يرجى إدخال رمز التحقق كاملاً (4 أرقام)' : 'Please enter the 4-digit code')
      return
    }

    if (!OTP_WEBHOOK_URL) {
      setErrorMessage(
        isRTL
          ? 'خدمة التحقق غير مفعّلة حالياً، يرجى المحاولة لاحقاً.'
          : 'Verification service is currently unavailable. Please try again later.'
      )
      return
    }

    setLoading(true)

    try {
      const response = await fetch(OTP_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify_otp',
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          code: enteredCode,
          timestamp: new Date().toISOString(),
        }),
      })

      const resData = (await response.json().catch(() => null)) as OtpResponse | null

      if (!response.ok || resData?.valid === false || resData?.verified === false || resData?.success === false) {
        setErrorMessage(
          resData?.message ||
            (isRTL ? 'رمز التحقق غير صحيح، يرجى إعادة المحاولة' : 'Invalid code, please try again')
        )
        return
      }

      localStorage.setItem('atomize_lead_verified', 'true')
      setIsVerified(true)
      setStep('success')
      setTimeout(() => setIsOpen(false), 1800)
    } catch {
      setErrorMessage(
        isRTL ? 'تعذر التحقق من الرمز حالياً، يرجى المحاولة لاحقاً' : 'Could not verify code right now, please try again'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    if (!canResend || !OTP_WEBHOOK_URL) return
    setCanResend(false)
    setTimer(60)
    setErrorMessage('')

    try {
      const response = await fetch(OTP_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'resend_otp',
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          name: formData.name.trim(),
        }),
      })
      if (!response.ok) {
        setCanResend(true)
        setErrorMessage(isRTL ? 'تعذر إعادة إرسال الرمز، حاول مرة أخرى' : 'Failed to resend code, please try again')
      }
    } catch {
      setCanResend(true)
      setErrorMessage(isRTL ? 'تعذر إعادة إرسال الرمز، حاول مرة أخرى' : 'Failed to resend code, please try again')
    }
  }

  if (isVerified && !isOpen) return null

  return (
    <>
      {/* Fixed side tab launcher (never auto-opens on load) */}
      {!isOpen && !isVerified && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={t('sticky.cta')}
          className="fixed bottom-44 start-0 z-40 flex flex-col items-center justify-center gap-2 min-w-[44px] py-4 px-2 rounded-e-lg border transition-colors hover:border-[var(--accent)]"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            borderInlineStartWidth: 0,
            color: 'var(--text)',
          }}
        >
          <ShieldCheck size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <span
            className={`type-small font-semibold whitespace-nowrap ${isRTL ? '' : 'rotate-180'}`}
            style={{ writingMode: 'vertical-rl' }}
          >
            {t('sticky.cta')}
          </span>
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.72)' }}
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-[480px] rounded-xl border p-6 md:p-8"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-4 end-4 min-w-[44px] min-h-[44px] rounded-lg border flex items-center justify-center"
              style={{ color: 'var(--text)', borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
              aria-label={isRTL ? 'إغلاق' : 'Close'}
            >
              <X size={18} aria-hidden="true" />
            </button>

            {step === 'form' && (
              <div>
                <div className="flex items-center gap-3 mb-6 pe-12">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <ShieldCheck size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 id="lead-modal-title" className="type-h3">
                      {isRTL ? 'توثيق الحساب والدخول' : 'Access Verification'}
                    </h2>
                    <p className="type-small" style={{ color: 'var(--text-sub)' }}>
                      {isRTL ? 'سجّل بياناتك لتصلك استشارتك التقنية ورمز الدخول' : 'Verify your details for instant access'}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label htmlFor="lead-name" className="block type-small font-semibold mb-2" style={{ color: 'var(--text)' }}>
                      {isRTL ? 'الاسم الكامل' : 'Full Name'}
                    </label>
                    <div className="relative">
                      <User
                        size={16}
                        className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
                        style={{ color: 'var(--text-muted)', [isRTL ? 'right' : 'left']: '14px' }}
                        aria-hidden="true"
                      />
                      <input
                        id="lead-name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={isRTL ? 'مثال: محمد أحمد' : 'e.g. John Doe'}
                        className="w-full min-h-[48px] rounded-lg border type-small"
                        style={{
                          backgroundColor: 'var(--surface2)',
                          borderColor: 'var(--border)',
                          color: 'var(--text)',
                          paddingInlineStart: '44px',
                          paddingInlineEnd: '14px',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lead-email" className="block type-small font-semibold mb-2" style={{ color: 'var(--text)' }}>
                      {isRTL ? 'البريد الإلكتروني' : 'Email Address'}
                    </label>
                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
                        style={{ color: 'var(--text-muted)', [isRTL ? 'right' : 'left']: '14px' }}
                        aria-hidden="true"
                      />
                      <input
                        id="lead-email"
                        type="email"
                        dir="ltr"
                        required
                        maxLength={150}
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full min-h-[48px] rounded-lg border type-small"
                        style={{
                          backgroundColor: 'var(--surface2)',
                          borderColor: 'var(--border)',
                          color: 'var(--text)',
                          paddingInlineStart: '44px',
                          paddingInlineEnd: '14px',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lead-phone" className="block type-small font-semibold mb-2" style={{ color: 'var(--text)' }}>
                      {isRTL ? 'رقم الواتساب' : 'WhatsApp Phone Number'}
                    </label>
                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
                        style={{ color: 'var(--text-muted)', [isRTL ? 'right' : 'left']: '14px' }}
                        aria-hidden="true"
                      />
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        dir="ltr"
                        maxLength={20}
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+20 10 1234 5678"
                        className="w-full min-h-[48px] rounded-lg border type-small"
                        style={{
                          backgroundColor: 'var(--surface2)',
                          borderColor: 'var(--border)',
                          color: 'var(--text)',
                          paddingInlineStart: '44px',
                          paddingInlineEnd: '14px',
                        }}
                      />
                    </div>
                  </div>

                  {errorMessage && (
                    <p className="type-small font-semibold text-center" role="alert" style={{ color: 'var(--danger)' }}>
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full min-h-[48px] rounded-lg type-small font-bold flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading ? (
                      <RefreshCw size={18} className="animate-spin" aria-hidden="true" />
                    ) : (
                      <>
                        <span>{isRTL ? 'إرسال رمز التوثيق' : 'Send Verification Code'}</span>
                        <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {step === 'otp' && (
              <div>
                <div className="text-center mb-6">
                  <div
                    className="w-12 h-12 rounded-lg mx-auto flex items-center justify-center mb-3"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <Lock size={22} aria-hidden="true" />
                  </div>
                  <h2 id="lead-modal-title" className="type-h3 mb-2">
                    {isRTL ? 'أدخل رمز التحقق' : 'Enter OTP Code'}
                  </h2>
                  <p className="type-small" style={{ color: 'var(--text-sub)' }}>
                    {isRTL
                      ? 'تم إرسال رمز مكون من 4 أرقام إلى:'
                      : 'A 4-digit code was sent to:'}{' '}
                    <span className="font-bold bidi-ltr block mt-1" style={{ color: 'var(--accent)' }}>
                      {formData.phone || formData.email}
                    </span>
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div className="flex justify-center items-center gap-3" dir="ltr">
                    {otp.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          otpInputsRef.current[idx] = el
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        aria-label={isRTL ? `الرقم ${idx + 1} من رمز التحقق` : `OTP digit ${idx + 1}`}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        onPaste={handleOtpPaste}
                        className="w-14 h-14 rounded-lg border text-center text-[22px] font-bold"
                        style={{
                          backgroundColor: 'var(--surface2)',
                          borderColor: digit ? 'var(--accent)' : 'var(--border)',
                          color: 'var(--text)',
                        }}
                      />
                    ))}
                  </div>

                  {errorMessage && (
                    <p className="type-small font-semibold text-center" role="alert" style={{ color: 'var(--danger)' }}>
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full min-h-[48px] rounded-lg type-small font-bold flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading ? (
                      <RefreshCw size={18} className="animate-spin" aria-hidden="true" />
                    ) : (
                      <span>{isRTL ? 'تأكيد ودخول' : 'Confirm & Access'}</span>
                    )}
                  </button>

                  <div className="flex items-center justify-between type-small" style={{ color: 'var(--text-muted)' }}>
                    <button
                      type="button"
                      onClick={() => setStep('form')}
                      className="min-h-[44px] hover:underline"
                      style={{ color: 'var(--text-sub)' }}
                    >
                      {isRTL ? 'تعديل البيانات' : 'Change details'}
                    </button>

                    {canResend ? (
                      <button
                        type="button"
                        onClick={handleResend}
                        className="min-h-[44px] font-bold hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        {isRTL ? 'إعادة إرسال الرمز' : 'Resend Code'}
                      </button>
                    ) : (
                      <span>
                        {isRTL ? `إعادة الإرسال بعد ${timer} ث` : `Resend in ${timer}s`}
                      </span>
                    )}
                  </div>
                </form>
              </div>
            )}

            {step === 'success' && (
              <div className="py-8 text-center">
                <div
                  className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <CheckCircle2 size={32} aria-hidden="true" />
                </div>
                <h2 id="lead-modal-title" className="type-h3 mb-2">
                  {isRTL ? 'تم التوثيق بنجاح' : 'Verified Successfully'}
                </h2>
                <p className="type-small" style={{ color: 'var(--text-sub)' }}>
                  {isRTL
                    ? 'شكراً لك، تم حفظ بياناتك وسيقوم فريقنا بالتواصل معك فوراً.'
                    : 'Your information is verified. Our team will reach out shortly.'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

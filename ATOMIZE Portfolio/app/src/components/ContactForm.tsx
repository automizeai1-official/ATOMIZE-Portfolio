'use client'

import { useState, type FormEvent } from 'react'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [name, setName] = useState('')
  const [business, setBusiness] = useState('')
  const [phone, setPhone] = useState('')
  const [need, setNeed] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !business.trim() || !phone.trim() || !need.trim()) {
      setError('Please complete all four fields before sending.')
      return
    }

    const body = [
      `Name: ${name.trim()}`,
      `Business: ${business.trim()}`,
      `Phone: ${phone.trim()}`,
      `What they need:\n${need.trim()}`,
    ].join('\n\n')

    window.location.href = `mailto:automizeai1@gmail.com?subject=${encodeURIComponent(
      `Free consultation request — ${business.trim()}`
    )}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="atom-card p-8" role="status" aria-live="polite">
        <h3 className="text-[20px] font-medium text-white mb-2">
          Your email client is ready to send.
        </h3>
        <p className="text-[15px] font-light text-white/75 mb-6">
          We received your request details for {business}. If your email app did not open, send us a message on WhatsApp or email us directly at automizeai1@gmail.com.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false)
            setName('')
            setBusiness('')
            setPhone('')
            setNeed('')
          }}
          className="btn-secondary px-5 py-2.5 text-[14px]"
        >
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="atom-card p-6 md:p-8 space-y-5">
      <div>
        <label htmlFor="contact-name" className="block text-[14px] font-normal text-white/90 mb-2">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full px-4 py-3 rounded-[8px] bg-navy border border-white/[0.16] text-white placeholder:text-white/40 text-[15px] font-light focus:border-white"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-business" className="block text-[14px] font-normal text-white/90 mb-2">
            Business
          </label>
          <input
            id="contact-business"
            name="business"
            type="text"
            autoComplete="organization"
            required
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="Company name"
            className="w-full px-4 py-3 rounded-[8px] bg-navy border border-white/[0.16] text-white placeholder:text-white/40 text-[15px] font-light focus:border-white"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-[14px] font-normal text-white/90 mb-2">
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+20 111 255 0714"
            className="w-full px-4 py-3 rounded-[8px] bg-navy border border-white/[0.16] text-white placeholder:text-white/40 text-[15px] font-light focus:border-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-need" className="block text-[14px] font-normal text-white/90 mb-2">
          What you need
        </label>
        <textarea
          id="contact-need"
          name="need"
          rows={4}
          required
          value={need}
          onChange={(e) => setNeed(e.target.value)}
          placeholder="Tell us what tool you want to build or what process takes too long today."
          className="w-full px-4 py-3 rounded-[8px] bg-navy border border-white/[0.16] text-white placeholder:text-white/40 text-[15px] font-light focus:border-white resize-y"
        />
      </div>

      {error && (
        <p role="alert" className="text-[14px] font-normal text-white border border-white/30 rounded-[8px] px-4 py-2.5">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary w-full sm:w-auto px-7 py-3 text-[15px]">
        Book a free consultation
      </button>
    </form>
  )
}

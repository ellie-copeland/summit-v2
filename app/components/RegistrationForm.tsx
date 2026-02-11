'use client'

import { useState, useCallback } from 'react'
import ScrollReveal from './ScrollReveal'

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || ''
const GHL_FORM_ID = 'TIU35o2TXYelFjeHzeEr'
const USE_GHL = true // Toggle between GHL embed and custom form

function Confetti() {
  const colors = ['#FF6B9D', '#C084FC', '#22D3EE', '#FBBF24', '#34D399', '#F472B6']
  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            background: colors[Math.floor(Math.random() * colors.length)],
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
          }}
        />
      ))}
    </div>
  )
}

function CustomForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      const newErrors: Record<string, boolean> = {}

      if (!form.name.trim()) newErrors.name = true
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = true
      if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) newErrors.phone = true

      setErrors(newErrors)
      if (Object.keys(newErrors).length > 0) return

      if (FORM_ENDPOINT) {
        try {
          await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
          })
        } catch {
          // silently continue — show success regardless for UX
        }
      }

      setSubmitted(true)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 5000)
    },
    [form]
  )

  if (submitted) {
    return (
      <>
        {showConfetti && <Confetti />}
        <div className="text-center py-12">
          <h2 className="font-heading font-extrabold text-4xl text-white mb-4">🎉 You&apos;re In!</h2>
          <p className="text-white/60 text-lg">Check your email for next steps. See you March 24.</p>
        </div>
      </>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
      {[
        { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
        { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
        { key: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 (555) 000-0000' },
      ].map((field) => (
        <div key={field.key}>
          <label className="block text-sm font-semibold text-white/60 mb-2">{field.label}</label>
          <input
            type={field.type}
            placeholder={field.placeholder}
            value={form[field.key as keyof typeof form]}
            onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
              errors[field.key] ? 'border-red-500' : 'border-white/10'
            } text-white placeholder:text-white/20 focus:border-brand-purple focus:outline-none transition-colors`}
          />
          {errors[field.key] && (
            <p className="text-red-400 text-xs mt-1">This field is required</p>
          )}
        </div>
      ))}
      <button type="submit" className="btn-primary w-full !py-4 text-lg">
        Reserve My Spot →
      </button>
    </form>
  )
}

function GHLEmbed() {
  return (
    <iframe
      src={`https://api.leadconnectorhq.com/widget/form/${GHL_FORM_ID}`}
      style={{ width: '100%', height: '771px', border: 'none', borderRadius: '12px' }}
      data-layout="{'id':'INLINE'}"
      data-trigger-type="alwaysShow"
      data-activation-type="alwaysActivated"
      data-deactivation-type="neverDeactivate"
      data-form-name="Built to Scale Registration"
      data-height="771"
      data-form-id={GHL_FORM_ID}
      title="Built to Scale Registration"
    />
  )
}

export default function RegistrationForm() {
  return (
    <section id="register" className="section-pad relative">
      <div className="max-w-2xl mx-auto px-6">
        <ScrollReveal>
          <div className="glass p-10 md:p-12">
            <h3 className="font-heading font-extrabold text-3xl text-white text-center mb-8">
              Reserve Your <span className="text-gradient">Spot</span>
            </h3>
            {USE_GHL ? <GHLEmbed /> : <CustomForm />}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

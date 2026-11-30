import { useState } from 'react'
import { Check, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import { COMPANY_INFO } from '../data/servicesData'

export default function ContactView() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.phone.trim()) return
    setSubmitted(true)
  }

  return (
    <div className="flex flex-col px-4 pt-4 pb-6 gap-5">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-tint text-brand w-fit mb-2">
          <MessageSquare className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider">Get In Touch</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Contact Us</h1>
        <p className="text-sm text-slate-600 mt-1">
          Reach Gib Stewart &amp; the Lake Oswego Pro team directly for scheduling or questions.
        </p>
      </div>

      {/* Direct Action Cards */}
      <div className="flex flex-col gap-2.5">
        <a
          href={COMPANY_INFO.phoneHref}
          className="min-h-[56px] bg-white rounded-2xl p-3.5 border border-slate-100 shadow-card flex items-center gap-3 hover:border-brand/40 transition-colors"
        >
          <div className="w-11 h-11 rounded-full bg-brand text-white flex items-center justify-center flex-shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-semibold text-slate-500">Call Direct</span>
            <span className="text-base font-bold text-slate-900">{COMPANY_INFO.phoneDisplay}</span>
          </div>
        </a>

        <a
          href={`mailto:${COMPANY_INFO.email}`}
          className="min-h-[56px] bg-white rounded-2xl p-3.5 border border-slate-100 shadow-card flex items-center gap-3 hover:border-brand/40 transition-colors"
        >
          <div className="w-11 h-11 rounded-full bg-brand-tint text-brand flex items-center justify-center flex-shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-semibold text-slate-500">Email Owner Support</span>
            <span className="text-sm font-bold text-slate-900 truncate">{COMPANY_INFO.email}</span>
          </div>
        </a>

        <a
          href={COMPANY_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[56px] bg-white rounded-2xl p-3.5 border border-slate-100 shadow-card flex items-center gap-3 hover:border-eco/40 transition-colors"
        >
          <div className="w-11 h-11 rounded-full bg-eco-soft text-eco flex items-center justify-center flex-shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-semibold text-slate-500">WhatsApp</span>
            <span className="text-sm font-bold text-slate-900">Chat with Lake Oswego Pro</span>
          </div>
        </a>

        <div className="min-h-[56px] bg-white rounded-2xl p-3.5 border border-slate-100 shadow-card flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-semibold text-slate-500">Headquarters</span>
            <span className="text-xs font-semibold text-slate-900">{COMPANY_INFO.address}</span>
          </div>
        </div>
      </div>

      {/* Quick Callback Form */}
      <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card">
        <h2 className="text-base font-bold text-slate-900 mb-3">Request a Fast Callback</h2>

        {submitted ? (
          <div className="p-4 rounded-xl bg-eco-soft border border-emerald-200 flex items-start gap-3">
            <Check className="w-5 h-5 text-eco flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-slate-900">Request Received!</p>
              <p className="text-xs text-slate-600 mt-1">
                Thank you, {formData.name}. We&apos;ll reach out to {formData.phone} shortly, or
                call {COMPANY_INFO.phoneDisplay} for immediate assistance.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setFormData({ name: '', phone: '', message: '' })
                }}
                className="mt-2 text-xs font-bold text-brand hover:underline"
              >
                Send another message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              required
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <input
              type="tel"
              required
              placeholder="Phone Number (e.g. 503-555-0199)"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <textarea
              rows={3}
              placeholder="Rooms, upholstery pieces, or preferred date..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 resize-none"
            />
            <button
              type="submit"
              className="min-h-[48px] w-full rounded-full bg-brand hover:bg-brand-hover active:scale-[0.98] text-white font-semibold text-sm transition-all shadow-sm"
            >
              Send Callback Request
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

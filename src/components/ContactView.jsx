import { useState } from 'react'
import {
  Calendar,
  Check,
  Clock,
  Home,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Trash2,
  X,
} from 'lucide-react'
import { COMPANY_INFO, SERVICE_AREAS, TIME_WINDOWS } from '../data/servicesData'

export default function ContactView({
  quoteDraft,
  onClearQuote,
  bookings,
  onAddBooking,
  onDeleteBooking,
  homeProfile,
}) {
  const [submittedRef, setSubmittedRef] = useState(null)
  const [formData, setFormData] = useState({
    name: homeProfile?.name || '',
    phone: homeProfile?.phone || '',
    area: homeProfile?.area || SERVICE_AREAS[0],
    date: '',
    windowId: TIME_WINDOWS[0].id,
    notes: homeProfile?.address ? `Address: ${homeProfile.address}` : '',
  })

  const handleAutofillHome = () => {
    if (!homeProfile) return
    setFormData((prev) => ({
      ...prev,
      name: homeProfile.name || prev.name,
      phone: homeProfile.phone || prev.phone,
      area: homeProfile.area || prev.area,
      notes: homeProfile.address ? `Address: ${homeProfile.address}` : prev.notes,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.phone.trim()) return

    const selectedWindow =
      TIME_WINDOWS.find((w) => w.id === formData.windowId) || TIME_WINDOWS[0]
    const refCode = `LO-${Math.floor(1000 + Math.random() * 9000)}`

    onAddBooking({
      id: refCode,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      area: formData.area,
      date: formData.date || 'Next Available',
      timeWindow: `${selectedWindow.label} (${selectedWindow.time})`,
      quoteTitle: quoteDraft?.title || 'Custom Cleaning Inquiry',
      quoteTotal: quoteDraft?.total ?? null,
      notes: formData.notes.trim(),
      createdAt: new Date().toLocaleDateString(),
    })

    setSubmittedRef(refCode)
    onClearQuote()
    setFormData((prev) => ({ ...prev, name: '', phone: '', date: '', notes: '' }))
  }

  return (
    <div className="flex flex-col px-4 pt-4 pb-6 gap-5 bg-gradient-to-b from-sky-100 via-slate-200/75 to-sky-100/80 min-h-full">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-sky-100 to-blue-100 border border-sky-200 text-brand w-fit mb-2">
          <MessageSquare className="w-4 h-4" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">Book &amp; Contact</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Schedule Your Clean</h1>
        <p className="text-sm text-slate-600 mt-1">
          Pick a preferred arrival window or reach Gib Stewart &amp; team directly.
        </p>
      </div>

      {/* Active Quote Draft Banner */}
      {quoteDraft && (
        <div className="bg-gradient-to-r from-sky-600 via-brand to-blue-700 text-white rounded-2xl p-4 flex items-start justify-between gap-3 shadow-lg shadow-sky-500/25">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-100">
              Attached Estimate
            </span>
            <p className="text-sm font-extrabold text-white mt-0.5">{quoteDraft.title}</p>
            <p className="text-xs text-sky-100/90 mt-0.5">{quoteDraft.details}</p>
            <p className="text-sm font-extrabold text-white mt-1">
              Est. ${quoteDraft.total} • {quoteDraft.duration}
            </p>
          </div>
          <button
            type="button"
            aria-label="Remove attached quote"
            onClick={onClearQuote}
            className="min-w-[36px] min-h-[36px] rounded-full bg-white/20 text-white hover:bg-white/30 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Booking & Callback Form */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/90 ring-1 ring-slate-900/5 shadow-[0_12px_30px_-6px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-base font-bold text-slate-900">Request Appointment Slot</h2>
          {homeProfile && (homeProfile.name || homeProfile.phone || homeProfile.address) && (
            <button
              type="button"
              onClick={handleAutofillHome}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-brand text-[11px] font-bold hover:bg-sky-100 transition-colors"
            >
              <Home className="w-3 h-3" />
              <span>Autofill Home</span>
            </button>
          )}
        </div>

        {submittedRef ? (
          <div className="p-4 rounded-xl bg-eco-soft border border-emerald-200 flex items-start gap-3">
            <Check className="w-5 h-5 text-eco flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-slate-900">
                Booking Saved ({submittedRef})
              </p>
              <p className="text-xs text-slate-600 mt-1">
                We&apos;ve saved your request below. Our team will confirm by phone shortly, or call{' '}
                {COMPANY_INFO.phoneDisplay} for immediate dispatch.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="mt-2 text-xs font-bold text-brand hover:underline"
              >
                Book another appointment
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

            {/* Neighborhood & Preferred Date */}
            <div className="grid grid-cols-2 gap-2">
              <select
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                aria-label="Service Area"
                className="min-h-[44px] px-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:border-brand"
              >
                {SERVICE_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>

              <input
                type="date"
                aria-label="Preferred Date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="min-h-[44px] px-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:border-brand"
              />
            </div>

            {/* Preferred Arrival Window */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                Preferred Arrival Window
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {TIME_WINDOWS.map((win) => {
                  const selected = formData.windowId === win.id
                  return (
                    <button
                      key={win.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, windowId: win.id })}
                      className={`min-h-[44px] px-2 py-1.5 rounded-xl border text-center transition-all ${
                        selected
                          ? 'border-brand bg-brand-tint text-brand font-bold'
                          : 'border-slate-200 bg-slate-50 text-slate-700 font-medium'
                      }`}
                    >
                      <span className="block text-xs">{win.label}</span>
                      <span className="block text-[10px] opacity-80">{win.time}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <textarea
              rows={2}
              placeholder="Stain notes, gate code, or upholstery details..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 resize-none"
            />

            <button
              type="submit"
              className="min-h-[48px] w-full rounded-full bg-gradient-to-r from-sky-500 via-brand to-blue-600 hover:from-brand hover:to-blue-700 active:scale-[0.98] text-white font-bold text-sm transition-all shadow-lg shadow-sky-500/25"
            >
              Confirm Booking Request
            </button>
          </form>
        )}
      </div>

      {/* Saved Bookings History (LocalStorage) */}
      {bookings.length > 0 && (
        <section className="flex flex-col gap-2.5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            My Saved Requests ({bookings.length})
          </h2>
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-sm flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-brand-tint text-brand">
                    {booking.id}
                  </span>
                  {booking.quoteTotal && (
                    <span className="text-xs font-extrabold text-slate-900">
                      Est. ${booking.quoteTotal}
                    </span>
                  )}
                </div>
                <p className="text-sm font-bold text-slate-900 mt-1 truncate">
                  {booking.quoteTitle}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 mt-1">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-brand" />
                    {booking.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3 text-brand" />
                    {booking.timeWindow}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">{booking.area}</p>
              </div>
              <button
                type="button"
                aria-label={`Delete booking ${booking.id}`}
                onClick={() => onDeleteBooking(booking.id)}
                className="min-w-[36px] min-h-[36px] rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </section>
      )}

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
    </div>
  )
}

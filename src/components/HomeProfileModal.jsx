import { useState } from 'react'
import {
  Calculator,
  Calendar,
  Check,
  Clock,
  Home,
  PawPrint,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react'
import { SERVICE_AREAS } from '../data/servicesData'

export default function HomeProfileModal({
  isOpen,
  onClose,
  homeProfile,
  onSaveProfile,
  bookings,
  onDeleteBooking,
  onEstimateForHome,
}) {
  const [draft, setDraft] = useState(homeProfile)
  const [savedNotice, setSavedNotice] = useState(false)

  if (!isOpen) return null

  const handleSave = (e) => {
    e.preventDefault()
    onSaveProfile({
      ...draft,
      name: draft.name.trim(),
      phone: draft.phone.trim(),
      address: draft.address.trim(),
    })
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2000)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-profile-title"
      className="absolute inset-0 z-50 flex items-end justify-center bg-slate-900/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-3xl p-5 shadow-2xl max-h-[88%] overflow-y-auto no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-sm">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <h2 id="home-profile-title" className="text-lg font-extrabold text-slate-900">
                My Home &amp; Bookings
              </h2>
              <p className="text-[11px] font-medium text-slate-500">
                Saved on this device • No login needed
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close My Home drawer"
            className="min-w-[40px] min-h-[40px] rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Home Profile Form */}
        <form
          onSubmit={handleSave}
          className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80 flex flex-col gap-2.5 mb-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-brand" />
              1-Tap Autofill Profile
            </span>
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-eco">
                <Check className="w-3.5 h-3.5" /> Saved
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Your Name"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className="min-h-[40px] px-3 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-brand"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
              className="min-h-[40px] px-3 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-brand"
            />
          </div>

          <select
            value={draft.area}
            onChange={(e) => setDraft({ ...draft, area: e.target.value })}
            aria-label="Saved Neighborhood"
            className="min-h-[40px] px-3 rounded-xl border border-slate-200 bg-white text-xs font-medium focus:outline-none focus:border-brand"
          >
            {SERVICE_AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Street Address / Gate Note (optional)"
            value={draft.address}
            onChange={(e) => setDraft({ ...draft, address: e.target.value })}
            className="min-h-[40px] px-3 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-brand"
          />

          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-700">Rooms:</span>
              <button
                type="button"
                onClick={() => setDraft({ ...draft, rooms: Math.max(1, draft.rooms - 1) })}
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 font-bold text-slate-800"
              >
                -
              </button>
              <span className="text-xs font-extrabold text-brand w-5 text-center">
                {draft.rooms}
              </span>
              <button
                type="button"
                onClick={() => setDraft({ ...draft, rooms: Math.min(10, draft.rooms + 1) })}
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 font-bold text-slate-800"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDraft({ ...draft, hasPets: !draft.hasPets })}
              className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                draft.hasPets
                  ? 'bg-sky-50 border-brand text-brand'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <PawPrint className="w-3.5 h-3.5" />
              <span>Pets</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="submit"
              className="min-h-[42px] rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              Save Home Profile
            </button>
            <button
              type="button"
              onClick={() => {
                onSaveProfile(draft)
                onClose()
                onEstimateForHome(draft)
              }}
              className="min-h-[42px] rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Estimate {draft.rooms} Rooms</span>
            </button>
          </div>
        </form>

        {/* Saved Bookings List */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
            My Saved Bookings ({bookings.length})
          </h3>
          {bookings.length === 0 ? (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 text-center text-xs text-slate-500">
              No saved booking requests yet. Use the Calculator or Packages tab to start one.
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-tint text-brand">
                        {booking.id}
                      </span>
                      {booking.quoteTotal && (
                        <span className="text-xs font-extrabold text-slate-900">
                          Est. ${booking.quoteTotal}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-slate-900 mt-1 truncate">
                      {booking.quoteTitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-slate-500 mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-brand" />
                        {booking.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-brand" />
                        {booking.timeWindow}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete booking ${booking.id}`}
                    onClick={() => onDeleteBooking(booking.id)}
                    className="min-w-[34px] min-h-[34px] rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

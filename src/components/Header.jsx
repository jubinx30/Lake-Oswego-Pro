import { useState } from 'react'
import { Bell, Phone, Sparkles, User, X } from 'lucide-react'
import { COMPANY_INFO } from '../data/servicesData'

const TAB_TITLES = {
  services: 'Services',
  calculator: 'Cost Estimator',
  packages: 'Packages',
  contact: 'Book & Contact',
}

export default function Header({ activeTab, onNavigate, onOpenHomeProfile, hasSavedHome }) {
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <header className="text-white">
      <div className="h-16 px-4 flex items-center justify-between gap-2">
        {/* Left: Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('services')}
          className="flex items-center gap-2.5 min-w-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl py-1 group"
        >
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white shadow-sm flex-shrink-0 group-active:scale-95 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-sky-100 truncate">
              Lake Oswego Pro
            </span>
            <span className="text-base font-extrabold text-white leading-tight truncate">
              {TAB_TITLES[activeTab] || 'Services'}
            </span>
          </div>
        </button>

        {/* Right Action Group */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            aria-label="Call Lake Oswego Carpet Cleaning Pros"
            className="h-9 px-3 rounded-full bg-white text-brand hover:bg-sky-50 active:scale-95 flex items-center gap-1.5 transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="text-xs font-extrabold">Call</span>
          </a>

          <button
            type="button"
            aria-label="Notifications"
            onClick={() => setShowNotifications((prev) => !prev)}
            className="relative w-10 h-10 rounded-full text-white/90 hover:text-white hover:bg-white/15 active:scale-95 flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Bell className="w-[18px] h-[18px]" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-sky-600 animate-pulse" />
          </button>

          <button
            type="button"
            aria-label="My Home & Bookings"
            onClick={onOpenHomeProfile}
            className="relative w-10 h-10 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="w-9 h-9 rounded-full bg-slate-900/40 border border-white/25 text-white flex items-center justify-center hover:bg-slate-900/60 transition-all">
              <User className="w-4 h-4" />
            </span>
            {hasSavedHome && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-blue-700" />
            )}
          </button>
        </div>
      </div>

      {/* Notification Banner */}
      {showNotifications && (
        <div className="mx-4 mb-3 p-3 rounded-xl bg-white text-slate-800 flex items-start justify-between gap-2 text-xs shadow-lg">
          <div>
            <p className="font-bold text-slate-900">Same-Week Slots Open</p>
            <p className="mt-0.5 text-slate-600">
              Serving Lake Oswego &amp; West Linn. Call {COMPANY_INFO.phoneDisplay} for priority booking.
            </p>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setShowNotifications(false)}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  )
}

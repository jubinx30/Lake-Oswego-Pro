import { useState } from 'react'
import { Bell, Phone, Sparkles, User, X } from 'lucide-react'
import { COMPANY_INFO } from '../data/servicesData'

const TAB_TITLES = {
  services: 'Services',
  calculator: 'Estimator',
  packages: 'Packages',
  contact: 'Contact',
}

export default function Header({ activeTab, onNavigate }) {
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <header className="flex-shrink-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="h-16 px-4 flex items-center justify-between gap-2">
        {/* Left: Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('services')}
          className="flex items-center gap-2.5 min-w-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-xl py-1"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-brand-hover flex items-center justify-center text-white shadow-sm flex-shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand truncate">
              Lake Oswego Pro
            </span>
            <span className="text-base font-bold text-slate-900 leading-tight truncate">
              {TAB_TITLES[activeTab] || 'Services'}
            </span>
          </div>
        </button>

        {/* Right Action Group */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            aria-label="Call Lake Oswego Carpet Cleaning Pros"
            className="w-11 h-11 rounded-full bg-brand-tint text-brand hover:bg-brand hover:text-white active:scale-95 flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Phone className="w-[18px] h-[18px]" />
          </a>

          <button
            type="button"
            aria-label="Notifications"
            onClick={() => setShowNotifications((prev) => !prev)}
            className="relative w-11 h-11 rounded-full text-slate-600 hover:text-brand hover:bg-slate-100 active:scale-95 flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-eco-bright ring-2 ring-white" />
          </button>

          <button
            type="button"
            aria-label="Contact & Account"
            onClick={() => onNavigate('contact')}
            className="w-11 h-11 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <span className="w-9 h-9 rounded-full bg-brand text-white flex items-center justify-center shadow-sm hover:bg-brand-hover transition-colors">
              <User className="w-[18px] h-[18px]" />
            </span>
          </button>
        </div>
      </div>

      {/* Lightweight Notification Popover */}
      {showNotifications && (
        <div className="mx-4 mb-3 p-3 rounded-xl bg-brand-light border border-sky-200 flex items-start justify-between gap-2 text-xs text-slate-700 shadow-sm">
          <div>
            <p className="font-semibold text-slate-900">Spring &amp; Summer Availability</p>
            <p className="mt-0.5 text-slate-600">
              Same-week appointments available in Lake Oswego. Call {COMPANY_INFO.phoneDisplay} for priority slots.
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
